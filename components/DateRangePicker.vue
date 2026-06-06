<script setup lang="ts">
import { addDays, format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-vue-next'

import { ref } from 'vue'
import { cn } from '@/lib/utils'
const emit = defineEmits(['date'])
const dated = new Date()
const date = ref({
  start: new Date(dated.getFullYear(),dated.getMonth(),-30),
  end: new Date(dated.getFullYear(),dated.getMonth(),30)
})
const showDate = () => {
 emit('date', date.value);

}

</script>

<template>
  <div :class="cn('grid gap-2', $attrs.class ?? '')">
    <Popover>
      <PopoverTrigger as-child>
        <Button
          id="date"
          :variant="'outline'"
          :class="cn(
            'w-[260px] justify-start text-left font-normal',
            !date && 'text-muted-foreground',
          )"
         
        >
          <CalendarIcon class="mr-2 h-4 w-4" />

          <span>
            {{ date.start ? (
              date.end ? `${format(date.start, 'LLL dd, y')} - ${format(date.end, 'LLL dd, y')}`
              : format(date.start, 'LLL dd, y')
            ) : 'Pick a date' }}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-auto p-0" :align="'end'" :avoid-collisions="true">
        <Calendar
          v-model.range="date"
          :columns="2"
           @update:modelValue="showDate"
        />
      </PopoverContent>
    </Popover>
  </div>
</template>