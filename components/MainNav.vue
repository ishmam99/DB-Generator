<script setup lang="ts">
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-vue-next';
import { useToast } from '@/components/ui/toast/use-toast'
const { toast } = useToast()
const store = useUserStore()
const supabase = useSupabaseClient()
const settings = ref()
const loading = ref(false)
const logo = ref()
const logo2 = ref()
const logoHandle = async(event) => {
  logo.value = event.target.files[0]

}
const logoHandle2 = async(event) => {
logo2.value = event.target.files[0]
}
settings.value = store.settings
const user = useSupabaseUser()
const fileUpload = async (file, media, type) => {

if (media)
{
  let fileName = new URL(media).pathname.split('/').pop();
       const data1 = await supabase
          .storage
          .from('avatar/site')
         .remove([fileName])
  }
  let name = `site_${Date.now()}`

    let ext = file.type == "image/png"?'png':"jpg"
    const { data, error } = await supabase
        .storage
        .from('avatar/site')
        .upload(name+'.'+ext, file)
        const publicUrl = supabase
          .storage
          .from('avatar/site')
    .getPublicUrl(data.path);
    
    if(type == 1)
    settings.value.site_logo = publicUrl.data.publicUrl
  else if (type == 2)
    settings.value.social_media_image = publicUrl.data.publicUrl
       const data1 = await $fetch('/api/admin/updateSettings', {
      method: 'post',
      body: settings.value
    })
  if (data1) {
    store.settings = data1
    }
}
const updateSettings = async () => {
  loading.value = true;
 
  if (logo.value)
  {
     fileUpload(logo.value,settings.value.site_logo,1)
 }
  if (logo2.value)
  {
   fileUpload(logo2.value,settings.value.social_media_image,2)
 }

  try {
    const data = await $fetch('/api/admin/updateSettings', {
      method: 'post',
      body: settings.value
    })
    if (data)
    {
      store.settings = data
       toast({
          title: 'Settings updated Successfully',
          variant: 'success',
       });
    }
  }
  catch (error)
  {
 toast({
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem with your request.',
          variant: 'destructive',

        });
  }
  loading.value = false
}
</script>

<template>
  <nav
    :class="cn('flex items-center space-x-4 lg:space-x-6', $attrs.class ?? '')"
  >
    <nuxt-link
      to="/dashboard"
      :active-class="'text-black dark:text-white dark:bg-gray-800 bg-gray-200 rounded-sm p-1'"
      class="text-sm font-medium transition-colors hover:text-primary 123"
    >
      Dashboard</nuxt-link
    >
   

    <Sheet>
      <SheetTrigger>
        <button
          class="text-sm font-medium transition-colors hover:text-primary 123"
        >
          Control Panel
        </button></SheetTrigger
      >
      <SheetContent class="overflow-y-scroll p-6">
        <SheetHeader class="mb-5">
          <SheetTitle>Admin Settings</SheetTitle>
          <SheetDescription>
            Enable Disable parts of your SAAS with one click
          </SheetDescription>
        </SheetHeader>
        <Separator />
        <form @submit.prevent="updateSettings()" class="space-y-5 mt-3">
          <Label>Project Name</Label>
          <Input name="project_name" v-model="settings.project_name" placeholder="Project Name"></Input>
          <div class="flex justify-between">
            <div class="space-y-3">
              <Label>Area</Label>
              <Select v-model="settings.area">
                <SelectTrigger class="w-[180px]">
                  <SelectValue placeholder="Select Area" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Area</SelectLabel>
                    <SelectItem value="billing"> Billing </SelectItem>
                    <SelectItem value="banana"> Banana </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div class="space-y-3">
              <Label>Security Level</Label>
              <Select v-model="settings.security_level">
                <SelectTrigger class="w-[180px]">
                  <SelectValue placeholder="Security Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Security Level</SelectLabel>
                    <SelectItem value="Level 1 "> Level 1 </SelectItem>
                    <SelectItem value="Level 2"> Level 2 </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div class="space-y-3">
          <Label>Company Name</Label>
          <Input name="company_name" v-model="settings.company_name" placeholder="Company Name"></Input>
        </div>
        <div class="space-y-3">
          <Label>Meta Desciption</Label>
          <Textarea placeholder="meta descriptions." v-model="settings.meta_descriptions" />
        </div><div class="space-y-3">
          <Label>Google Analytics Code</Label>
          <Input name="google_analytics_code" v-model="settings.google_analytics_code" placeholder="Gooogle ..."></Input></div><div class="space-y-3">
          <Label>Analytics Code</Label>
          <Textarea placeholder="Analytics code..." v-model="settings.analytics_code" /></div><div class="space-y-3">
          <Label for="picture">Site Logo</Label>
          <img :src="settings.site_logo" class="w-20 h-auto" alt="">
          <Input id="picture" accept="image/png, image/jpeg" @change="logoHandle" type="file" /></div>
          <div class="space-y-3">
          <Label for="picture">Social Media OG logo</Label>
          <img :src="settings.social_media_image" class="w-20 h-auto" alt="">
          <Input id="picture" accept="image/png, image/jpeg" @change="logoHandle2" type="file" /></div>
          <Button :disabled="loading">  <Loader2 v-if="loading" class="w-4 h-4 mr-2 animate-spin" /> Save Changes </Button>
        </form>
      </SheetContent>
    </Sheet>

    <nuxt-link
      to="/pricing"
      :active-class="'text-black dark:text-white dark:bg-gray-800 bg-gray-200 rounded-sm p-1'"
      class="text-sm font-medium transition-colors hover:text-primary"
    >
      Pricing
    </nuxt-link>
    <nuxt-link
      to="/contact"
      v-if="user == null"
      :active-class="'text-black dark:text-white dark:bg-gray-800 bg-gray-200 rounded-sm p-1'"
      class="text-sm font-medium transition-colors hover:text-primary"
    >
      Contact us
    </nuxt-link>
    <nuxt-link
      :active-class="'text-black dark:text-white dark:bg-gray-800 bg-gray-200 rounded-sm p-1'"
      to="/about"
      class="text-sm font-medium transition-colors hover:text-primary"
    >
      About
    </nuxt-link>
    <nuxt-link
      :active-class="'text-black dark:text-white dark:bg-gray-800 bg-gray-200 rounded-sm p-1'"
      to="/blog"
      class="text-sm font-medium transition-colors hover:text-primary"
    >
      Blog
    </nuxt-link>
    <nuxt-link
      v-if="!user"
      :active-class="'text-black dark:text-white dark:bg-gray-800 bg-gray-200 rounded-sm p-1'"
      to="/login"
      class="text-sm font-medium transition-colors hover:text-primary"
    >
      Login
    </nuxt-link>
  </nav>
</template>
<style scoped>
/* Styles for dark mode */
</style>
