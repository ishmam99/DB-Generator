
<template>
<Sheet>
    <SheetTrigger>  <Button variant="ghost" class="w-8 h-8 p-0">
        <span class="sr-only">Open menu</span>
        <MoreHorizontal class="w-4 h-4" />
      </Button></SheetTrigger>
    <SheetContent class="overflow-y-scroll">
      <SheetHeader>
        <SheetTitle>Enable / Display Sections </SheetTitle>
        <SheetTitle class="text-sm text-gray-500">Enable display parts of your SAAS with one click</SheetTitle>
        <Separator />
        <SheetDescription class="py-3">
          <form class="w-full space-y-1" @submit.prevent="onSubmit">
         <div class="py-3">
          <p class="font-semibold text-base text-black">Cookies banner</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
            <Switch :checked="userMeta.cookies_banner" @click="userMeta.cookies_banner == 0 ? userMeta.cookies_banner = 1 : userMeta.cookies_banner = 0" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">FAQ Page</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
             <Switch :checked="userMeta.faq_page" @click="userMeta.faq_page == 0 ?userMeta.faq_page = 1 : userMeta.faq_page = 0" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Pricing Page</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
             <Switch :checked="userMeta.pricing_page" @click="userMeta.pricing_page ==0 ?userMeta.pricing_page =1 : userMeta.pricing_page = 0" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Teams Functionality</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
           <Switch :checked="userMeta.team_functionality" @click="userMeta.team_functionality ==0 ? userMeta.team_functionality = 1 : userMeta.team_functionality = 0" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Magic.link</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
             <Switch :checked="userMeta.magic_link" @click="userMeta.magic_link == 0 ? userMeta.magic_link =1 : userMeta.magic_link = 0" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Change User email</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
            <Switch :checked="userMeta.change_user_email" @click="userMeta.change_user_email == 1 ?userMeta.change_user_email = 0 : userMeta.change_user_email = 1" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Dark Mode</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
             <Switch :checked="userMeta.dark_mode" @click="userMeta.dark_mode == 1 ?userMeta.dark_mode = 0 : userMeta.dark_mode = 0" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Blog</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
            <Switch :checked="userMeta.blog" @click="userMeta.blog ==1?userMeta.blog = 0 : userMeta.blog = 1" />
          </div>
         </div>
         <div class="py-3">
          <p class="font-semibold text-base text-black">Documentation</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
            <Switch :checked="userMeta.documentation" @click="userMeta.documentation == 1?userMeta.documentation = 0 : userMeta.documentation =1" />
          </div>
         </div>
         <!-- <div class="py-3">
          <p class="font-semibold text-base text-black">Changelog</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
            <Switch :checked="userMeta.cha" @click="userMeta.cookies_banner = !userMeta.cookies_banner" />
          </div>
         </div> -->
         <div class="py-3">
          <p class="font-semibold text-base text-black">Roadmap</p>
          <div class="flex items-center justify-between">
            <p>Allow user to see cookies banner</p>
           <Switch :checked="userMeta.roadmap" @click="userMeta.roadmap==1?userMeta.roadmap = 0: userMeta.roadmap = 1" />
          </div>
         </div>
         <Button :disabled="loading">Save <Loader2 v-if="loading" class="w-4 h-4 mr-2 animate-spin" /></Button>
         </form>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
</template>
<script setup lang="ts">
import { MoreHorizontal } from 'lucide-vue-next'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { boolean } from 'zod';
import { useToast } from '@/components/ui/toast/use-toast';
import { Loader2 } from 'lucide-vue-next';
const { toast } = useToast()
const loading = ref(false)
const onSubmit = async () => {
  loading.value = true
  try {
    const data = await $fetch('/api/users/update', {
      method: 'post',
      body: userMeta.value
    })
          toast({
          title: 'User Data Updated Successfully.',
        });
  }
  catch (error)
  {
      toast({
          title: 'Something went wrong.',
          description: 'Please try again',
          variant: 'destructive',

        });
  }
  loading.value = false
}
const props = defineProps<{
  user:object
}>()
const userMeta = ref({
  id:props.user?.id,
  faq_page:props.user?.faq_page,
  cookies_banner:props.user?.cookies_banner,
  pricing_page:props.user?.pricing_page,
  team_functionality:props.user?.team_functionality,
  magic_link:props.user?.magic_link,
  change_user_email:props.user?.change_user_email,
  blog:props.user?.blog,
  dark_mode:props.user?.dark_mode,
  documentation:props.user?.documentation,
  roadmap:props.user?.roadmap,
})

function copy(id: string) {
  navigator.clipboard.writeText(id)
}
</script>