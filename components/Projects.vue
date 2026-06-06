<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { BadgeInfoIcon, Loader2, Loader2Icon } from 'lucide-vue-next'
import { ref } from 'vue'
import { Handle, MarkerType, Position, useVueFlow } from '@vue-flow/core'
const {
  onConnect,
  addEdges,
  findNode,
  removeEdges,
  findEdge,
  getEdges,
  updateNodeInternals,
} = useVueFlow()
const { toast } = useToast()
const store = useUserStore()

const selectedProject = ref()
const open = ref(false)
const saving = ref(false)
const showNewProjectDialog = ref(false)
const project1 = ref()
const loading = ref(false)
const showPricing = ref(false)
const del = ref({
  id: '',
  stats: 0,
})
const editProject = ref()
const deleteProjectDialog = ref(false)
const emit = defineEmits(['showProjectsSlider'])
const project = ref({
  name: '',
  details: '',
  teamId: null,
  userId: store.user?.id,
  is_public: store.user?.current_plan.status == 'Active' ? false : true,
})
const team = {
  name: '',
  type: '',
  users: {
    create: {
      userId: '',
    },
  },
}
const createTeam = async () => {
  saving.value = true
  try {
    team.users.create.userId = user.value.id
    const data = await $fetch('/api/team/create', {
      method: 'post',
      body: team,
    })
    showNewTeamDialog.value = false
    data.projects = []
    teams.value.push(data)
    saving.value = false
    toast({
      title: 'Team created Successfully',
      variant: 'success',
    })
    selectedTeam.value = data
  } catch (error) {
    saving.value = false
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
}
const projects = computed(() => {
  let projectList = store.user?.projects
  if (store.user.teams.length > 0) {
    {
      store.user.teams.map((t) => {
        t.projects.map((p) => {
          if (!projectList.find((pr) => pr.id == p.id)) {
            projectList.push(p)
          }
        })
      })
    }
  }
  return projectList
})
// const updateProjectGet = (projectData) => {

// }
const updateProject = async () => {
  saving.value = true
  try {
    const data = await $fetch('/api/project/update', {
      method: 'post',
      body: {
        id: editProject.value.id,
        name: editProject.value.name,
        details: editProject.value.details,
        teamId: editProject.value.teamId,
      },
    })
    if (data) {
      getUser()
    }
    toast({
      title: 'Project Updated Successfully',
      variant: 'success',
    })
  } catch (error) {
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
  // showNewTeamDialog.value = false
  saving.value = false
}
const getUser = async () => {
  const user = await $fetch(`/api/users/${store.user.supabase_uid}`)
  if (user) {
    store.setUser(user)
    loading.value = false
    deleteProjectDialog.value = false
    // deleteTeamDialog.value = false
  }
}
const delStat = (id, stat) => {
  del.value.stat = stat
  del.value.id = id
}
const deleteProject = async (p) => {
  del.value.stat = 3
  try {
    const data = await $fetch('/api/project/delete', {
      method: 'post',
      body: p,
    })
    if (data) {
      toast({
        title: 'Project Deleted Successfully',
        variant: 'success',
      })
    }
    if (store.currentProject.id == p.id) {
      store.currentProject = null
    }
    getUser()
  } catch (error) {
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
  del.value.stat = 0
  del.value.id = ''
}
const allProjects = computed(() => {
  return store.user.projects.filter((p) => p.teamId == null)
})
const currentplan = computed(() => {
  if (store.user?.current_plan?.status == 'Active')
    return store.pricings.find(
      (e) => e.name == store.user.current_plan?.plan_name
    )
  else return store.pricings.find((e) => e.name == 'Free')
})
onMounted(async () => {
  if (store.currentProject == null) {
    store.currentProject = store.user?.projects[0]
    store.setProject(store.currentProject)
  }
  selectedProject.value = store.currentProject
})

watch(
  () => store.user,
  () => {
    if (!selectedProject.value && store.currentProject == null) {
      selectedProject.value = store.user?.projects[0]
    }
    if (selectedProject.value?.id != store.currentProject?.id) {
      selectedProject.value = store.currentProject
    }
  }
)
const saveTable = async () => {
  try {
    store.saveAvailable = false
    if (store.user) {
      if (store.currentProject) {
        let dataTable = []

        store.elements.map((el) => {
          if (el.projectId == store.currentProject?.id) {
            dataTable.push(JSON.stringify(el))
          }
        })

        const projectData = await $fetch(
          `/api/project/${store.currentProject.id}`,
          {
            method: 'post',
            body: dataTable,
          }
        )
        if (projectData) {
          let ind = store.user.projects.findIndex((e) => e.id == projectData.id)
          if (ind) {
            store.user.projects[ind] = projectData
          }
        }
      }
    }
  } catch (error) {}
}
watch(selectedProject, () => {
  if (store.currentProject?.id != selectedProject.value?.id) {
    saveTable()
    store.projectSwitching = true
    // store.elements = []
    getEdges.value.map((e) => removeEdges([e.id]))
    store.setProject(selectedProject.value)

    setTimeout(() => {
      store.projectSwitching = false
      selectedProject.value = store.currentProject
      emit('showProjectsSlider', true)
    }, 500)
  }
})
const createProject = async () => {
  loading.value = true

  if (
    currentplan.value.projectsAllowed == 'Unlimited' ||
    currentplan.value.projectsAllowed >
      store.user?.projects.filter((e) => e.userId == store.user.id).length
  ) {
    try {
      if (project.value.userId != null) {
        const data = await $fetch('/api/project/create', {
          method: 'post',
          body: project.value,
        })

        store.user.projects.push(data)
        if (data.teamId) {
          let ind = store.user.teams.findIndex((d) => d.id == data.teamId)
          store.user.teams[ind].projects?.push(data)
        }
        selectedProject.value = data
      }
      toast({
        title: 'Project Created Successfully',
        variant: 'success',
      })
    } catch (error) {
      toast({
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your request.',
        variant: 'warning',
      })
    }
    loading.value = false
    project.value.name = ''

    // showNewTeamDialog.value = false
  } else {
    deleteProjectDialog.value = false
    loading.value = false
    toast({
      title: 'Project creation failed !!',
      description:
        'Your allowed projects limit exceeded . Please Upgrade your plan for more projects',
      variant: 'warning',
    })
    showPricing.value = true

    // showNewTeamDialog.value = false
  }
}
</script>

<template>
  <Sheet v-model:open="showPricing">
    <SheetTrigger> </SheetTrigger>
    <SheetContent side="right" class="overflow-y-auto">
      <SheetHeader> </SheetHeader>

      <h1 class="pt-10 px-4 flex gap-1 text-yellow-600">
        <BadgeInfoIcon /> Please upgrade your plan to add more projects
      </h1>
      <PricingSlider />
    </SheetContent>
  </Sheet>
  <div class="bg-transparent dark:text-white">
    <div class="px-4 py-5 sm:px-6">
      <h2
        id="timeline-title"
        class="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2"
      >
        <span
          class="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium bg-blue-100 text-blue-800 mr-2"
        >
          PRO
        </span>

        My Projects
      </h2>
      <p class="mt-1 max-w-2xl text-sm text-gray-500 dark:text-gray-200">
        Manage your projects here.
      </p>
    </div>
    <div
      v-if="projects.length > 0"
      class="border-y border-gray-200 px-4 py-3 sm:px-6"
    >
      <div class="flow-root">
        <ul class="divide-y divide-gray-200">
          <li v-for="project in projects">
            <div class="flex items-center space-x-0 py-2">
              <div class="flex-1 min-w-0">
                <p
                  class="text-sm font-medium text-gray-700 dark:text-gray-200 truncate"
                >
                  {{ project.name }}
                  <span v-if="project.team" class="text-gray-500 text-xs"
                    >({{ project.team?.name }})</span
                  >
                </p>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <button
                    :disabled="project.id == selectedProject?.id"
                    @click="selectedProject = project"
                    class="inline-flex items-center border border-transparent text-xs font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2"
                    :class="
                      project.id == selectedProject?.id
                        ? 'text-blue-700 dark:text-blue-300  '
                        : 'text-green-700 px-2 py-1 bg-green-100 hover:bg-green-200 focus:ring-green-500'
                    "
                    type="submit"
                    name="project"
                    value="Edit"
                  >
                    <span v-if="project.id == selectedProject?.id"
                      >Selected</span
                    >
                    <span v-else>Select</span>
                  </button>
                  <button
                    class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded"
                    :class="
                      project.userId != store.user.id
                        ? 'bg-gray-100 text-gray-500'
                        : 'text-orange-700 bg-orange-100 hover:bg-orange-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500'
                    "
                    type="submit"
                    name="project"
                    value="Edit"
                    :disabled="project.userId != store.user.id"
                    @click="editProject = project"
                  >
                    Edit
                  </button>

                  <button
                    :disabled="project.userId != store.user.id"
                    v-if="del.stats == 0 && del.id != project.id"
                    class="inline-flex items-center px-1 py-1 border border-transparent text-xs font-medium rounded"
                    :class="
                      project.userId != store.user.id
                        ? 'bg-gray-100 text-gray-500'
                        : ' text-red-500 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
                    "
                    type="submit"
                    name="project"
                    value="Delete"
                    @click="delStat(project.id, 1)"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      ></path>
                    </svg>
                  </button>
                  <button
                    v-else-if="del.stat == 1 && del.id == project.id"
                    class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    type="submit"
                    name="project"
                    value="Edit"
                    @click="delStat(project.id, 2)"
                  >
                    Confirm
                  </button>
                  <button
                    v-else-if="del.stat == 2 && del.id == project.id"
                    class="inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    type="submit"
                    name="project"
                    value="Edit"
                    @click="deleteProject(project)"
                  >
                    Yes
                  </button>
                  <Loader2
                    v-else-if="del.stat == 3 && del.id == project.id"
                    class="w-4 h-4 mr-2 animate-spin"
                  />
                  <!-- deleteProject -->
                  <!-- <Dialog v-model:open="deleteProjectDialog" v-if="project.userId == store.user.id">
                    <DialogTrigger  @click="project1 = project">
                     
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Delete Project !! </DialogTitle>
                        <DialogDescription>
                          Are you sure you want to delete this project? Once
                          Deleted it can not be retrieved again.
                        </DialogDescription>
                      </DialogHeader>

                      <DialogFooter class="flex items-center">
                        <DialogCancel>Cancel</DialogCancel>
                        <Button :disabled="loading"
                          @click="deleteProject(project1)"
                          class="hover:bg-red-600 bg-red-500 flex items-center gap-1 px-1 sm:px-2"
                        >
                          <Loader2Icon v-if="loading" class="animate-spin" /><TrashIcon v-else class="w-5 h-5 sm:w-6 sm:h-6" /> Delete
                          
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog> -->
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <div v-else class="border-t border-gray-200 px-4 py-3 sm:px-6">
      <p class="text-gray-500 px-2 text-center py-4">
        No projects Available. Please add new Project
      </p>
    </div>
    <div class="px-4 py-6 sm:px-6">
      <div class="flex space-x-3">
        <div class="min-w-0 flex-1">
          <form v-if="editProject" @submit.prevent="updateProject(editProject)">
            <Label class="py-3">Edit project</Label>
            <div class="grid gap-4 py-4">
              <div class="flex-wrap space-y-2 items-center gap-4">
                <Label for="name" class="text-start"> Name </Label>
                <Input
                  id="name"
                  v-model="editProject.name"
                  class="col-span-3"
                />
              </div>
              <div
                v-if="store.user.teams && store.user.teams.length >= 1"
                class="flex-wrap space-y-2 items-center gap-4"
              >
                <Label for="name" class="text-start"> Team </Label>
                <Select v-model="<String>editProject.teamId">
                  <SelectTrigger class="w-full">
                    <SelectValue placeholder="Team" />
                  </SelectTrigger>
                  <SelectContent class="overflow-y-scroll col-span-3">
                    <SelectGroup v-for="data in store.user.teams">
                      <SelectItem :value="data.id">
                        {{ data.name }}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div class="flex-wrap space-y-2 items-center gap-4">
                <Label for="username" class="text-start"> Details </Label>
                <Textarea
                  v-model="editProject.details"
                  class="col-span-3"
                ></Textarea>
              </div>
            </div>
            <div class="flex justify-end gap-3 items-center">
              <Button type="submit">
                <span v-if="!saving">Save changes</span>
                <span v-else class="flex items-center">
                  <Loader2 class="w-4 h-4 mr-2 animate-spin" />
                  Please wait</span
                >
              </Button>
              <Button variant="outline" @click="editProject = null">
                Cancel
              </Button>
            </div>
          </form>
          <form v-else @submit.prevent="createProject">
            <div>
              <div>
                <Label class="py-3">Add a project</Label>

                <div class="mt-1 flex rounded-md shadow-sm">
                  <Input
                    required
                    type="text"
                    v-model="project.name"
                    placeholder="My New DB Schema"
                  />
                </div>
              </div>
            </div>
            <div class="mt-3 flex items-center justify-between">
              <Button
                type="submit"
                class="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ml-auto my-3"
                name="add_domain"
                :disabled="loading"
              >
                Add the project
                <Loader2Icon class="animate-spin" v-if="loading" />
              </Button>
            </div>
            <!--    <div
              class="my-3 group inline-flex items-start text-sm space-x-2 text-gray-500 hover:text-gray-900"
            >
             
             <svg
                class="flex-shrink-0 h-5 w-5 text-gray-400 group-hover:text-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fill-rule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                  clip-rule="evenodd"
                ></path>
              </svg>
             <span>
                You have
                <b>
                  {{
                    projects.filter((e) => e.userId == store.user.id).length
                  }}/{{ currentplan?.projectsAllowed }}
                </b>
                projects left in your account.
              </span>
            </div> -->
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
