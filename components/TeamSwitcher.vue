<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { cn } from '@/lib/utils'
import { CaretSortIcon, CheckIcon } from '@radix-icons/vue'
import { ref } from 'vue'
const store = useUserStore()
const user = computed(() => {
  return store.user
})
const { toast } = useToast()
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

const teams = computed(() => {
  return store.user?.teams
})

const selectedTeam = ref()

onMounted(async () => {
  if (store.user.teams.length < 1) {
    store.currentCompany = null
  }
  selectedTeam.value = store.currentCompany
})
const saving = ref(false)

const open = ref(false)
const showNewTeamDialog = ref(false)

watch(selectedTeam, async () => {
  store.setCompany(selectedTeam.value)
})
</script>

<template>
  <Dialog v-model:open="showNewTeamDialog">
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded="open"
          aria-label="Select a team"
          :class="cn(' justify-between', $attrs.class ?? '')"
        >
          <Avatar class="mr-2 h-5 w-5">
            <!-- <AvatarImage
              :src="`https://avatar.vercel.sh/${selectedTeam.}.png`"
              :alt="selectedTeam?.name"
            /> -->
            <AvatarFallback>{{
              selectedTeam?.name
                .split(' ')
                .map((word) => word[0])
                .join('')
            }}</AvatarFallback>
          </Avatar>
          <span class="text-xs"> {{ selectedTeam?.name }}</span>
          <CaretSortIcon class="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-full p-0">
        <Command
          :filter-function="
            (list, term) =>
              list.filter((i) => i.name?.toLowerCase()?.includes(term))
          "
        >
          <CommandList>
            <CommandInput placeholder="Search team..." />
            <CommandEmpty>No Team found.</CommandEmpty>
            <CommandGroup :heading="'Teams'">
              <CommandItem
                v-for="team in teams"
                :key="team.id"
                :value="team"
                class="text-sm"
                @select="
                  () => {
                    selectedTeam = team
                  }
                "
              >
                <Avatar class="mr-2 h-5 w-5">
                  <!-- <AvatarImage
                    :src="`https://avatar.vercel.sh/${team.value}.png`"
                    :alt="team.label"
                    class="grayscale"
                  /> -->
                  <AvatarFallback>{{
                    team.name
                      .split(' ')
                      .map((word) => word[0])
                      .join('')
                  }}</AvatarFallback>
                </Avatar>
                {{ team.name }}
                <CheckIcon
                  :class="
                    cn(
                      'ml-auto h-4 w-4',
                      selectedTeam === team ? 'opacity-100' : 'opacity-0'
                    )
                  "
                />
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandSeparator />
          <!-- <CommandList  v-if="store.user?.current_plan && user.role == 'user'">
            <CommandGroup>
              <DialogTrigger as-child>
                <CommandItem
                  value="{ name: 'Create Team' }"
                  @select="
                    () => {
                      open = false
                      showNewTeamDialog = true
                    }
                  "
                >
                  <PlusCircledIcon class="mr-2 h-5 w-5" />
                  Create Team
                </CommandItem>
              </DialogTrigger>
            </CommandGroup>
          </CommandList> -->
        </Command>
      </PopoverContent>
    </Popover>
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
              <Input id="name" v-model="team.name" placeholder="Acme Inc." />
            </div>
            <div class="space-y-2 w-full">
              <Label for="plan">Subscription plan</Label>
              <Select v-model="team.type" name="type" class="w-full">
                <SelectTrigger class="w-full">
                  <SelectValue placeholder="Select a plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">
                    <span class="font-medium">Single</span> -
                    <span class="text-muted-foreground"> Single User </span>
                  </SelectItem>
                  <SelectItem value="multiple">
                    <span class="font-medium">Multiple</span> -
                    <span class="text-muted-foreground"> Multiple Users </span>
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
</template>
