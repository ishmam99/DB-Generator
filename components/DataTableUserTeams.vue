// DataTableDropDown.vue
<script setup lang="ts">
import { MoreHorizontal } from 'lucide-vue-next'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

defineProps<{
  user:object
}>()

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>

<template>
<Sheet >
    <SheetTrigger> {{ user?.email}} </SheetTrigger>
    <SheetContent class="p-5">
      <SheetHeader>
        <SheetTitle>Companies of {{ user?.name}}</SheetTitle>
        <Separator />
        <SheetDescription>
         
        <div v-for="team in user?.teams" class="flex space-y-3 py-2 items-center justify-between">
          <div class="flex">
            <Avatar class="h-10 w-10 hidden sm:flex" v-if="user">
                      <AvatarImage
                        v-if="team.team?.user?.avatar_url"
                        :src="team.team?.user?.avatar_url"
                        alt="@shadcn"
                      />
                      <AvatarFallback>{{
                       team.team?.user?.first_name[0] + team.team?.user?.last_name[0]
                      }}</AvatarFallback>
                    </Avatar>
            
          
                <div class="px-2">
                  <p class="font-semibold text-gray-900 text-base">{{ team.team?.name}}</p>
                  <p class="font-semibold text-gray-900 text-xs">{{ team.team?.user?.name}}</p>
                </div>
              </div>
                <div class="items-end">
                 <p v-if="team.team?.userId == user?.id" class="border rounded-lg px-3 py-2 text-gray-900 font-medium">Owener</p>
                 <p v-else class="border rounded-lg px-3 py-2 text-gray-900 font-medium">Member</p>
                </div>
          
        </div>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</template>