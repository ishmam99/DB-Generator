import { PrismaClient } from '@prisma/client'

const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const projectData = await readBody(event)

  const project = await client.dbtool_project.delete({
    where: {
      id: projectData.id,
    },
  })
  return project
})
