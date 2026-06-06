<script setup lang="ts">
const list = useAttrs().list

</script>

<template>
  {{ list }}
  <div class="space-y-8">
    <div v-for="user in list" >
      <div  class="flex items-center">
      <Avatar class="h-9 w-9">
        <AvatarImage src="/avatars/01.png" alt="Avatar" />
        <AvatarFallback>{{ user?.name.split(' ').map(word => word[0]).join('')}}</AvatarFallback>
      </Avatar>
      <div class="ml-4 space-y-1">
        <p class="text-sm font-medium leading-none">
           {{ user.name }}
        </p>
        <p class="text-sm text-muted-foreground">
          {{ user.email }}
        </p>
      </div>
      <div class="ml-auto font-medium">
        <span class="badge"></span>
        {{ user.name }}
      </div>
    </div>
    </div>
    
  </div>
</template>