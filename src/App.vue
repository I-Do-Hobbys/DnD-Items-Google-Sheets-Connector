<template>
  <v-app>
    <v-main>
      <v-container fluid class="pa-0">
        <!-- Search -->
        <v-text-field
          v-model="search"
          append-inner-icon="mdi-magnify"
          density="compact"
          label="Search items"
          variant="outlined"
          hide-details
          single-line
          clearable
        />
        <div class="d-flex">
          <!-- Type filter -->
          <v-combobox
            width="34vw"
            v-model="selectedTypes"
            label="Type"
            :items="types"
            multiple
            clearable
            variant="outlined"
            hide-details
            density="compact"
          />
          <!-- Rarity filter -->
          <v-combobox
            width="34vw"
            v-model="selectedRarities"
            label="Rarity"
            :items="rarities"
            multiple
            clearable
            variant="outlined"
            hide-details
            density="compact"
          />

          <!-- Max gold filter -->
          <v-text-field
          width="34vw"
            v-model="selectedMaxValue"
            label="Max Value"
            type="number"
            clearable
            variant="outlined"
            hide-details
            density="compact"
          />
        </div>
        <!-- Table -->
        <v-data-table-virtual
          :items="filteredItems"
          :fixed-header="true"
          :hover="true"
          height="94vh"
        >
          <!-- Tooltip for the "name" column -->
          <template #item.name="{ item }">
            <div class="d-flex align-center justify-space-between ga-2">
              <v-tooltip
                :interactive="true"
                location="end"
                :text="mainItems.find(i => i.name === item.name)?.description || 'No description'"
              >
                <template #activator="{ props }">
                  <span v-bind="props">{{ item.name }}</span>
                </template>
              </v-tooltip>

              <v-btn
                density="compact"
                size="x-large"
                icon
                :href="mainItems.find(i => i.name === item.name)?.url"
                target="_blank"
                rel="noopener"
                :disabled="!mainItems.find(i => i.name === item.name)?.url"
              >
                <v-icon
                  v-if="mainItems.find(i => i.name === item.name)?.url"
                  icon="mdi-link-variant"
                />
                <v-icon v-else icon="mdi-link-variant-off" />
              </v-btn>
            </div>
          </template>
        </v-data-table-virtual>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const serverAddress = import.meta.env.VITE_API_URL
const mainItems = ref([]);
const search = ref('');

// Selected filters (bound to comboboxes)
const selectedTypes = ref([]);
const selectedRarities = ref([]);
const selectedMaxValue = ref("");

// All unique options
const types = ref([]);
const rarities = ref([]);
const sources = ref([]);

// Fetch and preprocess data
onMounted(async () => {
  try {
    const response = await axios.get(serverAddress)
    mainItems.value = Array.isArray(response?.data) ? response.data : []

    // Fill combobox options
    const visibleItems = mainItems.value.filter(i => i.visible !== 'FALSE')
    types.value = [...new Set(visibleItems.map(i => i.type).filter(Boolean))].sort()
    rarities.value = [...new Set(visibleItems.map(i => i.rarity).filter(Boolean))].sort()
    sources.value = [...new Set(visibleItems.map(i => i.source).filter(Boolean))].sort()
    console.log(visibleItems);
  } catch (error) {
    console.error(error)
  }
})

// Computed filtered list
const filteredItems = computed(() => {
  return mainItems.value
    .filter(i => i.visible !== 'FALSE')
    .filter(i => {
      // 🔍 Dynamic search across all keys
      if (search.value) {
        const q = search.value.toLowerCase()
        const matches = Object.keys(i).some(key => {
          const val = i[key]
          return val != null && String(val).toLowerCase().includes(q)
        })
        if (!matches) return false
      }

      // ✅ Type filter
      if (selectedTypes.value.length > 0 && !selectedTypes.value.includes(i.type)) {
        return false
      }
      // ✅ Rarity filter
      if (selectedRarities.value.length > 0 && !selectedRarities.value.includes(i.rarity)) {
        return false
      }
      // ✅ Max value filter
      if (selectedMaxValue.value) {
        const max = Number(selectedMaxValue.value)
        if (i.value > max) return false
      }

      return true
    })
    // remove non-needed fields
    .map(({ description, url, visible, available_from, ...rest }) => rest)
})

</script>
