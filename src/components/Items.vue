<template>
  <v-container class="pa-0 fill-screen" style="max-width: 100%; width: 100%;">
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
    height="90vh"
    >
      <!-- Tooltip for the "name" column -->
      <template #item.name="{ item, index }">
        <div class="d-flex align-center justify-space-between ga-2">
          <v-tooltip :interactive=true location="end" :text="items[index]?.description">
            <template #activator="{ props }">
              <span v-bind="props">{{ item.name }}</span>
            </template>
          </v-tooltip>

          <v-btn
            density="compact"
            size="x-large"
            icon
            :href="item?.url"
            target="_blank"
            rel="noopener"
          >
            <v-icon icon="mdi-link-box-variant-outline" />
          </v-btn>
        </div>
      </template>
    </v-data-table-virtual>
  </v-container>
</template>

<script setup>
  import { onMounted, ref } from 'vue';
  import axios from 'axios';

  const serverAddress = "http://localhost:5000/api/sheet_data"
  const items = ref([]);
  const filteredItems = ref([]);
  const search = ref('')

  onMounted( async ()=>{
    try{
      const response = await axios.get(serverAddress);
      // console.log(response?.data);
      console.log(response.status);
      items.value = response?.data;
      filteredItems.value = items.value
      .filter(item => item.visible !== "FALSE") // exclude if visible is explicitly false
      .map(({ description, url, visible, ...rest }) => rest);

    }
    catch(error)
    {
      console.error(error);
    }

  });
</script>

<style scoped>
</style>