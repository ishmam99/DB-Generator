import { serverSupabaseUser } from '#supabase/server'
export default defineNuxtRouteMiddleware((to, from) => {
  const user = useSupabaseUser()
  
  if (to.fullPath == '/dashboard' && user?.value?.role != 'anon')
  {
   return abortNavigation()
    }
  if (to.query.token)
  {
    
   }
})
