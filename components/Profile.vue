<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from '@/components/ui/toast/use-toast'
import { Loader2 } from 'lucide-vue-next'
import { FormField } from '~/components/ui/form'
const { toast } = useToast()
const loading = ref(true)
const verifiedEmails = ref(['m@example.com', 'm@google.com', 'm@support.com'])
const store = useUserStore()

const supabase = useSupabaseClient()
const user = ref({
  first_name: store.user?.first_name,
  last_name: store.user?.last_name,
  id: store.user?.id,
  avatar_url: store.user?.avatar_url,
  supabase_uid: store.user?.supabase_uid,
  email: store.user?.email,
})
const showOverlay = ref(false)
const handleFileInputChange = async (event) => {
  const file = event.target.files[0]
  if (!file) return
  showOverlay.value = true
  if (user.value.avatar_url) {
    let fileName = new URL(user.value.avatar_url).pathname.split('/').pop()
    const data1 = await supabase.storage
      .from('sitemap_public')
      .remove([fileName])
  }
  try {
    const { data, error } = await supabase.storage
      .from('sitemap_public')
      .upload(`sitemap_public_${Date.now()}.png`, file)

    const publicUrl = supabase.storage
      .from('sitemap_public')
      .getPublicUrl(data.path)

    showOverlay.value = false

    if (error) {
      toast({
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your request.',
        variant: 'destructive',
      })
    }

    user.value.avatar_url = publicUrl.data.publicUrl
    store.user.avatar_url = user.value.avatar_url
    const data11 = await $fetch('/api/users/update', {
      method: 'post',
      body: user.value,
    })
    toast({
      title: 'Profile Image uploaded Successfully',
      variant: 'success',
    })
  } catch (error) {
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
}
const onSubmit = async () => {
  loading.value = false
  try {
    const data = await $fetch('/api/users/update', {
      method: 'post',
      body: user.value,
    })
    toast({
      title: 'Profile Data Updated Successfully',
      variant: 'success',
    })
    getUser()
  } catch (error) {
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
  loading.value = true
}
const getUser = async () => {
  const user = await $fetch(`/api/users/${store.user.supabase_uid}`)
  if (user) {
    store.setUser(user)
  }
}
</script>
<template>
  <div class="bg-transparent dark:text-white">
    <div>
      <div class="px-4 py-5 sm:px-6">
        <h2
          id="timeline-title"
          class="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2"
        >
          <span
            class="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium bg-blue-100 text-blue-800 mr-2"
          >
            PRO
          </span>

          My Profile
        </h2>
        <p class="my-1 max-w-2xl text-sm text-gray-500 dark:text-gray-200">
          Manage your profile here.
        </p>
        <p class="my-1 max-w-2xl text-sm font-semibold text-gray-500 dark:text-gray-200">
          Credit Used this month :
          <span class="text-blue-400">{{
            store.user.currentMonthTokens?.token
          }}</span>
        </p>
      </div>
      <div class="border-t border-gray-200 px-4 py-5 sm:px-6">
        <div
          class="relative w-24 my-5 h-24 overflow-hidden border-2 border-gray-200 rounded-full cursor-pointer"
        >
          <img
            v-if="user.avatar_url"
            :src="user.avatar_url"
            class="object-cover w-full h-full"
          />
          <div
            v-else
            class="flex items-center justify-center w-full h-full text-gray-500 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-8 h-8"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M10 0a10 10 0 1 0 10 10A10 10 0 0 0 10 0zM9 9H5v2h4v4h2v-4h4V9h-4V5H9v4z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <label
            for="avatar-upload"
            class="absolute inset-0 opacity-0 cursor-pointer"
          >
            <span class="sr-only">Upload avatar</span>
            <input
              id="avatar-upload"
              type="file"
              @change="handleFileInputChange"
              class="w-full h-full"
            />
          </label>
          <div
            v-if="showOverlay"
            class="absolute inset-0 flex items-center justify-center bg-gray-500 opacity-50 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-8 h-8 text-white animate-pulse"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M10 0a10 10 0 1 0 10 10A10 10 0 0 0 10 0zM9 9H5v2h4v4h2v-4h4V9h-4V5H9v4z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>

        <form class="space-y-8 w-full" @submit.prevent="onSubmit">
          <FormField name="username">
            <FormItem>
              <FormLabel>First Name</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="first name"
                  v-model="user.first_name"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
            <FormItem>
              <FormLabel>Last Name</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="last name"
                  v-model="user.last_name"
                />
              </FormControl>
              <FormDescription>
                This is your public display name. It can be your real name or a
                pseudonym.
              </FormDescription>
              <FormMessage />
            </FormItem>
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  disabled
                  placeholder="shadcn"
                  v-model="user.email"
                />
              </FormControl>
              <FormDescription> This is your primary email. </FormDescription>
              <FormMessage />
            </FormItem>
          </FormField>
          <div class="flex gap-2 justify-start">
            <Button v-if="loading" type="submit"> Update profile </Button>
            <Button v-else disabled>
              <Loader2 class="w-4 h-4 mr-2 animate-spin" />
              Please wait
            </Button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
