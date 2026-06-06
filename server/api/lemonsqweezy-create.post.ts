import { PrismaClient } from '@prisma/client'
import { defineEventHandler, readBody } from 'h3'
import { serverSupabaseServiceRole } from '#supabase/server'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  if (event.req.method !== 'POST') {
    return {
      success: false,
      message: 'Method Not Allowed',
    }
  }
  const body = await readBody(event)
  try {
    let authUser = null
    let user = null
    if( body.meta.custom_data.app ==  process.env.APP_DOMAIN)
    {
        const supabase = serverSupabaseServiceRole(event)
        const { data } = await supabase.auth.admin.listUsers()
      
        authUser = data.users.find(
          (e) => e.email == body.data.attributes.user_email
        )
      if (authUser)
      {
         user = await client.dbtool_user.findFirst({
           where: {
             email: body.data.attributes.user_email,
           },
         })
       
      }
      else {
        let name_parts = body.data.attributes.user_name.split(' ')
        let first_name = name_parts.slice(0, -1).join(' ')
        let last_name = name_parts[name_parts.length - 1]
         authUser = await supabase.auth.signUp({
           email: body.data.attributes.user_email,
           password: '12345678',
           options: {
             data: {
               first_name: first_name,
               last_name: last_name,
             },
           },
         })
      }

      if (user) {
         const update = await client.dbtool_lemonsqueezy_membership.create({
           data: {
             user_id:user.id,
             lemon_customer_id: String(body.data.attributes.customer_id),
             lemon_product_id: String(body.data.attributes.product_id),
             lemon_variant_id: String(body.data.attributes.variant_id),
             subscription_id: String(
               body.data.attributes.first_subscription_item.subscription_id
             ),
             plan_name: String(body.meta.custom_data.plan_name),
           },
         })
         const userUpdate = await client.dbtool_user.update({
           where: {
             email: body.data.attributes.user_email,
           },
           data: {
             lemon_customer_id: String(body.data.attributes.customer_id),
             plan_valid_till: String(body.data.attributes.renews_at),
             current_plan_lemon: String(
               body.data.attributes.first_subscription_item.subscription_id
             ),
           },
         })
       } else {
         let first_name = ''
         let last_name = ''
         if (authUser.user_metadata.full_name) {
           let name_parts = authUser.user_metadata.full_name.split(' ')
           first_name = name_parts.slice(0, -1).join(' ')
           last_name = name_parts[name_parts.length - 1]
         } else if (authUser.user_metadata.first_name) {
           first_name = authUser.user_metadata.first_name
           last_name = authUser.user_metadata.last_name
         }
         const userData = {
           supabase_uid: authUser.id,
           first_name: first_name,
           last_name: last_name,
           email: authUser.email,
           avatar_url: authUser.user_metadata.avatar_url,
         }
         //  const user = await readBody(event)
         let user = await client.dbtool_user.create({
           data: userData,
           // skipDuplicates: true,
         })
        const update = await client.dbtool_lemonsqueezy_membership.create({
          data: {
            user_id: user.id,
            lemon_customer_id: String(body.data.attributes.customer_id),
            lemon_product_id: String(body.data.attributes.product_id),
            lemon_variant_id: String(body.data.attributes.variant_id),
            subscription_id: String(
              body.data.attributes.first_subscription_item.subscription_id
            ),
            plan_name: String(body.meta.custom_data.plan_name),
          },
        })
         const userUpdate = await client.dbtool_user.update({
           where: {
             email: body.data.attributes.user_email,
           },
           data: {
             lemon_customer_id: String(body.data.attributes.customer_id),
             plan_valid_till: String(body.data.attributes.renews_at),
             current_plan_lemon: String(
               body.data.attributes.first_subscription_item.subscription_id
             ),
           },
         })
       }

  return { success: true, message: 'Success' }
    }
    else return { success: false, message: 'Not from '+process.env.APP_DOMAIN }
   } catch (error) {
    return { success: false, message: error+'oops' }
  }
})

