// DataTableDropDown.vue
<script setup lang="ts">


defineProps<{
  team:object
}>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>

<template>
<Sheet>
    <SheetTrigger> {{ team.name}} </SheetTrigger>
    <SheetContent class="p-5">
      <SheetHeader>
        <SheetTitle>Users of {{ team.name}}</SheetTitle>
        <Separator />
        <SheetDescription>
    
        <div v-for="teamUser in team.users" class="flex space-y-3 py-2 items-center justify-between">
          <div class="flex"> <Avatar>
                  <AvatarImage :src="teamUser.user.avatar_url" />
                  <AvatarFallback>{{
             
                 teamUser.user?.first_name[0] + teamUser.user?.last_name[0]
            }}</AvatarFallback>
                </Avatar>
                <div class="px-2">
                  <p class="font-semibold text-gray-900 text-base">{{ teamUser.user?.name}}</p>
                  <p class="font-semibold text-gray-900 text-xs">{{ teamUser.user?.email}}</p>
                </div>
              </div>
                <div class="items-end">
                 <p  class="border rounded-lg px-3 py-2 text-gray-900 font-medium">{{ teamUser.access_type}}</p>
                 
                </div>
          
        </div>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</template>