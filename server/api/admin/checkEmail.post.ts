import { serverSupabaseServiceRole } from '#supabase/server'
export default defineEventHandler(async (event) => {
  const email = await readBody(event)
  const client = serverSupabaseServiceRole(event)
  const {data} = await client.auth.admin.listUsers()
  
  let found = data.users.find((e) => e.email == email.email)
  if (found) return true
  else return false
})
