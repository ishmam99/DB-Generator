<script setup lang="ts">
// import { useRoute } from 'vitepress'
import { cn } from '@/lib/utils'
// import { Button } from '~/components/ui/button'

interface Item {
  title: string
  href: string
}

const $route = useRoute()

const sidebarNavItems: Item[] = [
  {
    title: 'Account',
    href: '/profile',
  },
  {
    title: 'Appearance',
    href: '/profile/appearance',
  },
  // {
  //   title: 'Notifications',
  //   href: '/profile/notification',
  // },
  // {
  //   title: 'Display',
  //   href: '/profile/display',
  // },
  {
    title: 'Team',
    href: '/profile/team',
  },
 
  {
    title: 'Billings',
    href: '/profile/billings',
  },
  {
    title: 'Invoice',
    href: '/profile/invoice',
  },
  {
    title: 'Password',
    href: '/profile/password',
  },
  
]
</script>

<template>
  <nav class="flex flex-wrap space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1">
    <nuxt-link 
      v-for="item in sidebarNavItems"
      :key="item.title"
    
      :to="item.href"
    
     
    >
    <div :class="cn(
        'w-full text-left justify-start text-solid px-2 rounded-md py-2',
        $route.path === `${item.href}` ?'bg-gray-200 hover:bg-gray-300 dark:bg-slate-600 dark:hover:bg-gray-500':'bg-neutral border-none shadow-transparent hover:bg-muted ' ,
      )">
         {{ item.title }}
    </div>
     
    </nuxt-link>
  </nav>
</template>