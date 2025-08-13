<template>
  <v-app>
    <v-main>
      <!-- <router-view /> -->
      <v-container fluid class="pa-0">
        <v-text-field
          v-model="search"
          append-inner-icon="mdi-magnify"
          density="compact"
          label="Search items"
          variant="outlined"
          hide-details
          single-line
        ></v-text-field>
        <v-data-table-virtual 
        :items="filteredItems"
        :fixed-header=true
        :hover=true
        :search="search"
        height="96vh"
        >
          <!-- Tooltip for the "name" column -->
          <template #item.name="{ item }">
            <div class="d-flex align-center justify-space-between ga-2">
              <v-tooltip :interactive=true location="end" :text="items.find(i => i.name === item.name)?.description || 'No description'">
                <template #activator="{ props }">
                  <span v-bind="props">{{ item.name }}</span>
                </template>
              </v-tooltip>
              <v-btn
                density="compact"
                size="x-large"
                icon
                :href="items.find(i => i.name === item.name)?.url"
                target="_blank"
                rel="noopener"
                :disabled="!items.find(i => i.name === item.name)?.url"
              >
                <v-icon v-if="items.find(i => i.name === item.name)?.url" icon="mdi-link-variant" />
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
  import { onMounted, ref, watch } from 'vue';
  import axios from 'axios';

  const serverAddress = "http://localhost:5000/api/sheet_data"
  const items = ref([]);
  const filteredItems = ref([]);
  const search = ref('')

  watch(filteredItems, (newVal) => {
    console.log('filteredItems:', newVal);
  });


  onMounted( async ()=>{
    try{
      const response = await axios.get(serverAddress);
      // console.log(response?.data);
      console.log(response.status);
      items.value = response?.data;
      filteredItems.value = items.value
      .filter(item => item.visible !== "FALSE") // exclude if visible is explicitly false
      .map(({ description, url, visible, available_from, ...rest }) => rest);

    }
    catch(error)
    {
      console.error(error);
    }

  });
</script>

<style scoped>
</style>
