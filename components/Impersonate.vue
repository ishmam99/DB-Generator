<template>
    <div>
        <Button @click="login" :disabled="loading">  <Loader2 v-if="loading" class="w-4 h-4 mr-2 animate-spin" /> Login</Button>
    </div>
</template>

<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { Loader2 } from 'lucide-vue-next';
const { toast } = useToast()
const supabase = useSupabaseClient()
const store = useUserStore()
const loading = ref(false)
const props = defineProps(['email'])
const login = async () => {
    loading.value = true
    try {
        const data = await $fetch('/api/admin/impersonate', {
            method: 'post',
            body: {
                email: props.email
            }
        })
       
        toast({
          title: `Logged in as ${props.email}`,
          variant: 'success',
        });
       
        let token = data.data.properties?.email_otp
        const d = await supabase.auth.verifyOtp({ email: props.email, type: 'magiclink', token })
     store.$reset()
        setTimeout(() => {
          
            navigateTo('/home')
        }, 2000);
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

<style scoped>

</style>