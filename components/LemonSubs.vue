<script setup lang="ts">
import { ArrowBigRight } from 'lucide-vue-next';
import { ExternalLink } from 'lucide-vue-next';
import { ChevronRightIcon } from 'lucide-vue-next';
import { ChevronLeftIcon } from 'lucide-vue-next';
import moment from 'moment';
const list = useAttrs().list
const items = ref([]); // Your array of items
const itemsPerPage = ref(5);
const currentPage = ref(1);

// Calculate the total number of pages
const pageCount = computed(() => Math.ceil(list.length / itemsPerPage.value));

// Calculate the range of items to display for the current page
const displayedItems = computed(() => {
  const end = (currentPage.value ) * itemsPerPage.value;
  const start = end - itemsPerPage.value;
 
  return list?.data.slice(start,end);
  // return list.data
});

// Go to the previous page
const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
};

// Go to the next page
const nextPage = () => {
  if (currentPage.value < pageCount.value) {
    currentPage.value++;
  }
};
const gotoPage = (page) => {
    currentPage.value = page;
};
</script>

<template>
 
  <div class="space-y-5 border-2 rounded-lg p-3">
 <div class="grid grid-cols-5">

      <div class="ml-4 space-y-1">
        <p class="text-sm font-medium leading-none">
         User Details
        </p>
        
      </div>
      <div class="font-medium">
        
      Product Name
     
      </div>
      <div class="font-medium flex items-center gap-1">
        Status
      
      </div>
      <div class="font-medium flex items-center gap-1">
        Created At
      
      </div>
      <div class="font-medium flex items-center gap-1">
        Renews At
      
      </div>
      <!-- <div class="font-medium flex items-center gap-1">
        Link
      
      </div> -->
    </div>
    <Separator />
    <div v-for="transaction in displayedItems" >
      <div class="grid grid-cols-5">

      <div class="ml-4 text-start">
        <p class="text-sm font-medium leading-none">
           {{ transaction.attributes.user_name }}
        </p>
        <p class="text-sm text-muted-foreground">
          {{ transaction.attributes.user_email }}
        </p>
      </div>
      <div class="text-start font-medium">
        
        {{ transaction.attributes.product_name }}
    
      </div>
      <div class="font-medium">
        
      
       <span class="badge text-xs bg-gray-300 rounded-lg p-1"> {{ transaction.attributes.status_formatted }}</span>
      </div>
      <div class="font-medium">
        
      {{moment(transaction.attributes.created_at).format('Do, MMM Y') }}
      
      </div>
      <div class="font-medium">
        
      {{moment(transaction.attributes.renews_at).format('Do, MMM Y') }}
      
      </div>
     
      
    </div>
    <Separator />
    </div>
   
  </div> 
  <!-- <div class="flex justify-center gap-2">
      <Button @click="prevPage" class="px-2 bg-gray-100 text-gray-800 border-none hover:bg-gray-200" :disabled="currentPage === 1"> <ChevronLeftIcon /> </Button>
      <Button v-for="page in pageCount" @click="gotoPage(page)" :class="page!=currentPage?'bg-gray-100 text-gray-700 hover:bg-gray-200 border-none':''"> {{ page}}</Button>
     
      <Button @click="nextPage" class="px-2 bg-gray-100 text-gray-800 border-none hover:bg-gray-200" :disabled="currentPage === pageCount"><ChevronRightIcon /></Button>
    </div> -->
</template>