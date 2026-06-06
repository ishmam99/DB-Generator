<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { cn } from '@/lib/utils'
import { CaretSortIcon, CheckIcon, PlusCircledIcon } from '@radix-icons/vue'
import { Loader2Icon, PlusIcon } from 'lucide-vue-next'
import { ref } from 'vue'
const { toast } = useToast()
const store = useUserStore()
const selectedProject = ref()
const open = ref(false)
const showNewTeamDialog = ref(false)
const loading = ref(false)
const project = {
  name: '',
  details: '',
  teamId: null,
  userId: store.user?.id,
  is_public: store.user?.current_plan?.status == 'Active' ? false : true,
}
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
  if (store.currentCompany != null) {
    return store.currentCompany.projects
  }
})
const allProjects = computed(() => {
  return store.user.projects.filter((p) => p.teamId == null)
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
      let dataTable = []

      store.elements.map((el) => {
        if (el.projectId == store.currentProject?.id) {
          dataTable.push(JSON.stringify(el))
        }
      })

      if (store.currentProject) {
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
  } catch (error) {
    console.log(error)
  }
}
watch(selectedProject, () => {
  if (store.currentProject?.id != selectedProject.value?.id) {
    saveTable()
    store.projectSwitching = true
    // store.elements = []
  
    store.setProject(selectedProject.value)

    setTimeout(() => {
      store.projectSwitching = false
      selectedProject.value = store.currentProject
    }, 500)
  }
})
const createProject = async () => {
  loading.value = true

  if (
    store.user?.current_plan?.status == 'Active' ||
    store.user?.projects.length < 3
  ) {
    try {
      if (project.userId != null) {
        const data = await $fetch('/api/project/create', {
          method: 'post',
          body: project,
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
      })
    } catch (error) {
      toast({
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with your request.',
        variant: 'warning',
      })
    }
    loading.value = false
    showNewTeamDialog.value = false
  } else {
    loading.value = false
    toast({
      title: 'Project creation failed !!',
      description: 'Free users can save maximum of 3 projects',
      variant: 'destructive',
    })
    showNewTeamDialog.value = false
  }
}
</script>

<template>
  <Dialog v-model:open="showNewTeamDialog">
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded="open"
          aria-label="Select a Project"
          :class="
            cn('w-[170px] sm:w-[200px]  justify-between', $attrs.class ?? '')
          "
        >
          <Avatar class="mr-2 h-5 w-5">
            <!-- <AvatarImage
              :src="`https://avatar.vercel.sh/${selectedTeam.}.png`"
              :alt="selectedTeam?.name"
            /> -->
            <AvatarFallback>{{
              selectedProject?.name
                .split(' ')
                .map((word) => word[0])
                .join('')
            }}</AvatarFallback>
          </Avatar>
          <span class="sm:block hidden truncate ...">
            {{ selectedProject?.name }}
          </span>
          <CaretSortIcon class="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-[200px] p-0">
        <Command
          :filter-function="
            (list, term) =>
              list.filter((i) => i.name?.toLowerCase()?.includes(term))
          "
        >
          <CommandList>
            <CommandInput placeholder="Search project..." />
            <CommandEmpty>No Project found.</CommandEmpty>
            <CommandGroup
              v-if="projects?.length > 0"
              :heading="'Team Projects'"
            >
              <CommandItem
                v-for="project in projects"
                :key="project.id"
                :value="project"
                class="text-sm"
                @select="
                  () => {
                    selectedProject = project
                    open = false
                  }
                "
              >
                {{ project.name }}

                <CheckIcon
                  :class="
                    cn(
                      'ml-auto h-4 w-4',
                      selectedProject?.id === project?.id
                        ? 'opacity-100'
                        : 'opacity-0'
                    )
                  "
                />
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandSeparator />
          <CommandList>
            <CommandGroup>
              <CommandItem
                v-for="project in allProjects"
                :key="project.id"
                :value="project"
                class="text-sm"
                @select="
                  () => {
                    selectedProject = project
                    open = false
                  }
                "
              >
                {{ project.name }}

                <CheckIcon
                  :class="
                    cn(
                      'ml-auto h-4 w-4',
                      selectedProject?.id === project.id
                        ? 'opacity-100'
                        : 'opacity-0'
                    )
                  "
                />
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <DialogTrigger as-child>
                <CommandItem
                  value="{ name: 'Create Project' }"
                  @select="
                    () => {
                      open = false
                      showNewTeamDialog = true
                    }
                  "
                >
                  <PlusCircledIcon class="mr-2 h-5 w-5" />
                  Create Project
                </CommandItem>
              </DialogTrigger>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
    <DialogContent>
      <form action="" @submit.prevent="createProject()">
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
          <DialogDescription>
            Add a new project to manage tables.
            <br />
            <span
              v-if="
                !store.user.current_plan?.status == 'Active' &&
                store.user.projects.length == 3
              "
              class="text-amber-600 text-[12px]"
              >! You exceded the limit of creating more projects. Please
              subscribe to create more</span
            >
          </DialogDescription>
        </DialogHeader>
        <div>
          <div class="space-y-4 py-2 pb-4">
            <div class="space-y-2">
              <Label for="name">Project name</Label>
              <Input id="name" v-model="project.name" placeholder="Acme Inc." />
            </div>

            <div
              v-if="
                store.user.current_plan?.status == 'Active' &&
                store.user.teams.length < 1
              "
              class="space-y-2"
            >
              <Label for="name"> Team </Label>
              <Dialog
                v-if="
                  store.user.current_plan?.status == 'Active' &&
                  store.user.teams.length < 1
                "
              >
                <DialogTrigger as-child>
                  <Button variant="outline" class="w-full gap-2">
                    Add New Team <PlusIcon />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <form action="" @submit.prevent="createTeam()">
                    <DialogHeader>
                      <DialogTitle>Create Team</DialogTitle>
                      <DialogDescription>
                        Add a new Team to manage projects and users.
                      </DialogDescription>
                    </DialogHeader>
                    <div>
                      <div class="space-y-4 py-2 pb-4">
                        <div class="space-y-2">
                          <Label for="name">Team name</Label>
                          <Input
                            id="name"
                            v-model="team.name"
                            placeholder="Acme Inc."
                          />
                        </div>
                        <div class="space-y-2 w-full">
                          <Label for="plan">Subscription plan</Label>
                          <Select
                            v-model="team.type"
                            name="type"
                            class="w-full"
                          >
                            <SelectTrigger class="w-full">
                              <SelectValue placeholder="Select a plan" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="single">
                                <span class="font-medium">Single</span> -
                                <span class="text-muted-foreground">
                                  Single User
                                </span>
                              </SelectItem>
                              <SelectItem value="multiple">
                                <span class="font-medium">Multiple</span> -
                                <span class="text-muted-foreground">
                                  Multiple Users
                                </span>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="button"
                        variant="outline"
                        @click="showNewTeamDialog = false"
                      >
                        Cancel
                      </Button>
                      <Button type="submit" v-if="!saving"> Continue </Button>
                      <Button type="submit" disabled v-else>
                        <svg
                          class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            class="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            stroke-width="4"
                          ></circle>
                          <path
                            class="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Saving ..
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
              <Select v-else v-model="project.teamId" class="w-full">
                <SelectTrigger class="col-span-3 w-full">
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
            <div class="space-y-2 w-full">
              <Label for="plan">Project Details</Label>
              <Textarea v-model="project.details" placeholder="Details" />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            @click="showNewTeamDialog = false"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            :disabled="
              loading ||
              (store.user.current_plan?.status == 'Active' &&
                store.user.projects.length == 3)
            "
          >
            <span v-if="!loading">Continue</span>
            <span v-else class="flex gap-2 items-center justify-between"
              ><Loader2Icon class="animate-spin" /> Creating ...</span
            >
          </Button>
          <nuxt-link
            to="/pricing"
            v-if="
              !store.user.current_plan?.status == 'Active' &&
              store.user.projects.length == 3
            "
            class="bg-green-600 px-3 py-2 rounded-lg text-white h-9 font-semibold text-sm"
            >Updgrade</nuxt-link
          >
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
