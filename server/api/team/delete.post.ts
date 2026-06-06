import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()
export default defineEventHandler(async (event) => {
  const teamData = await readBody(event)
  const team = await client.dbtool_team.delete({
    where: {
      id: teamData.id,
    },
  })
  return team
})
