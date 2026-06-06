import { PrismaClient } from "@prisma/client"
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const user = await readBody(event) 
  
  return await client.dbtool_user.update({
    where: {
      id: user.id,
    },
    data: user,
  })
  
})
