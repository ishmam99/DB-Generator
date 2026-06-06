<script setup lang="ts">
import { ToastTitle, type ToastTitleProps } from 'radix-vue'
import { cn } from '@/lib/utils'
import { CheckCircleIcon, CheckCircle2Icon } from 'lucide-vue-next';

const props = defineProps<ToastTitleProps & { class?: string }>()


</script>

<template>
  <ToastTitle v-bind="props" :class="cn('text-sm dark:text-gray-100 flex gap-2 font-semibold [&+div]:text-xs', props.class)">
     
    <slot />

    
  </ToastTitle>
</template>
