import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const settings = await readBody(event) 
   return await client.admin_settings.update({
     where: {
       id: settings.id,
     },
     data: settings,
   })
  
  
})
