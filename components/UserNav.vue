<script setup lang="ts">

const account = useUserStore()
const supabase = useSupabaseClient()
const user = useSupabaseUser()
const logout = async () => {
  const { error } = await supabase.auth.signOut()
 
   account.$reset()
  useRouter().push('/')
}
const login = () => {}
definePageMeta({
  middleware: 'auth',
})

</script>

<template>
  
  <DropdownMenu v-if="account.user">
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" class="relative h-8 w-8 rounded-full">
        <Avatar class="h-8 w-8">
         
          <AvatarImage :src="account.user?.avatar_url" alt="@shadcn" />
          <AvatarFallback>{{ account.user?.name.split(' ').map(word => word[0]).join('')}}</AvatarFallback>
        </Avatar>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56" align="start">
      <DropdownMenuLabel class="font-normal space-x-2 flex">
        <div class="flex flex-col space-y-1">
          <p class="text-sm font-medium leading-none">{{ account.user.name }}</p>
          <p class="text-xs leading-none text-muted-foreground">
           {{ account.user.email }}
          </p>
        </div>
    
          
            

      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <nuxt-link to="/profile">
          <DropdownMenuItem>
            Profile

            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem></nuxt-link
        >
     
        <nuxt-link v-if="user"  to="/dashboard">
          <DropdownMenuItem>
            Dashboard
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem></nuxt-link
        >
        <nuxt-link to="/profile/billing">
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem></nuxt-link
        >
        <nuxt-link to="/profile/team">
        <DropdownMenuItem>
          Team
          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
        </DropdownMenuItem> </nuxt-link>
        <!-- <DropdownMenuItem>New Team</DropdownMenuItem> -->
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>

     
        <Button @click="logout"> Log out</Button>
        <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
