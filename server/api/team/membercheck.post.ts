import { PrismaClient } from '@prisma/client'
const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const user = await client.dbtool_user.findFirst({
    where: {
      email: body.email,
    },
  })
  if (!user)
    return false
  const updatedTeam = await client.dbtool_team_users.findFirst({
    where: {
      teamId: body.teamId,
      userId: user.id,
    },
  })
  if (updatedTeam)
    return true 
  else false
})
