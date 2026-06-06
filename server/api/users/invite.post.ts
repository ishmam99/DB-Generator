import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
  )
  const user = await readBody(event)
  // return supabase
  return await supabase.auth.api.inviteUserByEmail(user)
})
