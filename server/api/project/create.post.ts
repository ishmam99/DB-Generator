import { PrismaClient } from '@prisma/client'

const client = new PrismaClient()

export default defineEventHandler(async (event) => {
  const project = await readBody(event)
  project.slug = Math.random().toString(20).substr(2, 10)

  const createdProject = await client.dbtool_project.create({
    data: project,
  })
  return createdProject
})
