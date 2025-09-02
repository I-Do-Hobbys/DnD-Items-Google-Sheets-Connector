<template>
  <v-app>
    <v-main>
      <!-- <v-btn :disabled="page === 'shop_items'" @click="PageSwitch('shop_items')">
        Shop Items
      </v-btn>
      <v-btn :disabled="page === 'guild_items'" @click="PageSwitch('guild_items')">
        Guild Items
      </v-btn>
      <v-btn :disabled="page === 'guild_recipes'" @click="PageSwitch('guild_recipes')">
        Guild Recipes
      </v-btn> -->
      <!-- <router-view /> -->
      <v-container v-if="page === 'shop_items'" fluid class="pa-0">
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
        height="94vh"
        >
          <!-- Tooltip for the "name" column -->
          <template #item.name="{ item }">
            <div class="d-flex align-center justify-space-between ga-2">
              <v-tooltip :interactive=true location="end" :text="mainItems.find(i => i.name === item.name)?.description || 'No description'">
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
                <v-icon v-if="mainItems.find(i => i.name === item.name)?.url" icon="mdi-link-variant" />
                <v-icon v-else icon="mdi-link-variant-off" />
              </v-btn>
            </div>
          </template>
        </v-data-table-virtual>
      </v-container>
      <!-- <v-container v-if="page === 'guild_items'" fluid class="pa-0">

      </v-container>
      <v-container v-if="page === 'guild_recipes'" fluid class="pa-0">

      </v-container> -->
    </v-main>
  </v-app>
</template>

<script setup>
  import { onMounted, ref, watch } from 'vue';
  import axios from 'axios';

  const serverAddress = import.meta.env.VITE_API_URL
  const mainItems = ref([]);
  const filteredItems = ref([]);
  const search = ref('');
  const page = ref('shop_items');

  watch(filteredItems, (newVal) => {
    console.log('filteredItems:', newVal);
  });


  onMounted( async ()=>{
    try{
      const response = await axios.get(serverAddress);
      // console.log(response?.data);
      console.log(response.status);
      mainItems.value = response?.data;
      if(Array.isArray(mainItems.value)){
        filteredItems.value = mainItems.value
        .filter(item => item.visible !== "FALSE") // exclude if visible is explicitly false
        .map(({ description, url, visible, available_from, ...rest }) => rest);
      }
      else{
        console.warn("No array present in response data");
      }
    }
    catch(error)
    {
      console.error(error);
    }

  });

  function PageSwitch(pageToSwitchTo) {
    page.value = pageToSwitchTo;
  }

</script>

<style scoped>
</style>
