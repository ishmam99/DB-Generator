<script setup lang="ts">
import { ChevronRightIcon } from 'lucide-vue-next';
import { ChevronLeftIcon } from 'lucide-vue-next';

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
 
  return list.slice(start,end);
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
 
  <div class="space-y-5 h-[300px]">
   
    <div v-for="transaction in displayedItems" >
      <div class="flex items-center">
   
      <div class="ml-4 space-y-1">
        <p class="text-sm font-medium leading-none">
           {{ transaction.source?.billing_details?.name }}
        </p>
        <p class="text-sm text-muted-foreground">
          {{ transaction.source?.billing_details?.email }}
        </p>
      </div>
      <div class="ml-auto font-medium">
        <span class="badge"></span>
        ${{ transaction.amount/1000 }}
      </div>
    </div>
    </div>
   
  </div> <div class="flex justify-center gap-2">
      <Button @click="prevPage" class="px-2 bg-gray-100 text-gray-800 border-none hover:bg-gray-200" :disabled="currentPage === 1"> <ChevronLeftIcon /> </Button>
      <Button v-for="page in pageCount" @click="gotoPage(page)" :class="page!=currentPage?'bg-gray-100 text-gray-700 hover:bg-gray-200 border-none':''"> {{ page}}</Button>
     
      <Button @click="nextPage" class="px-2 bg-gray-100 text-gray-800 border-none hover:bg-gray-200" :disabled="currentPage === pageCount"><ChevronRightIcon /></Button>
    </div>
</template>