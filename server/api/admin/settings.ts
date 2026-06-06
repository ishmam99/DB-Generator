import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const teams = await client.admin_settings.findFirst({
    where: {
      slug: 'db-tool',
    },
  })
  return teams
})
