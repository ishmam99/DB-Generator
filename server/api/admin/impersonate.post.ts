import { serverSupabaseServiceRole } from '#supabase/server'
export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event)
  const email = await readBody(event) 
 
  return await client.auth.admin.generateLink({
    type: 'magiclink',
    email: email.email,
  })
})