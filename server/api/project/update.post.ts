import { PrismaClient } from '@prisma/client'

const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const projectData = await readBody(event)
  // return projectData
  const project = await client.dbtool_project.update({
    where: {
      id: projectData.id,
    },
    data: projectData,
  })
  return project
})
