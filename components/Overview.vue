<script setup lang="ts">
import { VisAxis, VisStackedBar, VisXYContainer } from '@unovis/vue'
import moment from 'moment';
const props = defineProps(['data'])

type Data = typeof data[number]
const data = [
  { name: 'Jan', total: 0 },
  { name: 'Feb', total: 0 },
  { name: 'Mar', total: 0 },
  { name: 'Apr', total: 0 },
  { name: 'May', total: 0 },
  { name: 'Jun', total: 0 },
  { name: 'Jul', total: 0 },
  { name: 'Aug', total: 0 },
  { name: 'Sep', total: 0 },
  { name: 'Oct', total: 0 },
  { name: 'Nov', total: 0 },
  { name: 'Dec', total: 0 },
]
const monthlyCount = () => {
  data.map((m) => {
    let total = 0;
    props.data.map((e) => {
     let date = moment(e.created_at)
      if (date.format('MMM') == m.name && date.year() == moment().year())
      {
        total++;
      }

    })
    m.total = total;
  })
}
onMounted(() => {
  monthlyCount()
 
})
</script>

<template>
  <VisXYContainer height="350px" width="auto" :margin="{ left: 20, right: 20 }" :data="data">
    <VisStackedBar
      :x="(d: Data, i: number) => i"
      :y="(d: Data) => d.total"
      color="#41b883"
      :rounded-corners="4"
      :bar-padding="0.15"
    />
    <VisAxis
      type="x"
      :num-ticks="data.length"
      :tick-format="(index: number) => data[index]?.name"
      :grid-line="false"
      :tick-line="false" color="#888888"
    />
    <VisAxis
      type="y"
      :num-ticks="11"
      :tick-format="(index: number) => data[index]?.total"
      :grid-line="false"
      :tick-line="false"
      :domain-line="false" color="#888888"
    />
  </VisXYContainer>
</template>