<template>
  <Dialog v-model:open="showShare">
    <DialogTrigger> </DialogTrigger>
    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle></DialogTitle>
        <DialogDescription>
          Anyone who has this link will be able to view this.
        </DialogDescription>
      </DialogHeader>
      <Tabs default-value="account" class="w-full">
        <TabsList class="w-full">
          <TabsTrigger class="w-full" value="account"> Share link </TabsTrigger>
          <TabsTrigger class="w-full" value="password">
            Invite By Email
          </TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div class="flex items-center justify-center gap-4 py-4">
            <div class="flex justify-end gap-4 w-full items-center">
              <Label for="link" class="sr-only"> Link </Label>
              <Input id="link" v-model="url" read-only />
            </div>
            <Button
              @click="copyUrl"
              size="sm"
              class="px-3"
              :class="copied ? 'bg-green-500 hover:bg-green-700' : ''"
            >
              <span class="sr-only">Copy</span>
              <CheckIcon v-if="copied" />
              <CopyIcon class="w-4 h-4" v-else />
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="password">
          <form
            @submit.prevent="inviteUser"
            v-if="store.currentProject.teamId"
            class="flex justify-end gap-4 py-4 items-center"
          >
            <Input
              type="email"
              required
              v-model="invitationEmail"
              placeholder="Enter an email to send invitation"
              class="w-full"
            />
            <Button :disabled="sending">
              <Loader2 v-if="sending" class="w-4 h-4 mr-2 animate-spin" />
              Invite</Button
            >
          </form>
          <div v-else>
            <h1 class="text-center text-yellow-700">No Teams selected!</h1>
            <p class="text-xs text-center text-gray-400">
              Email invitation is supported for only team projects
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <DialogFooter class="sm:justify-start">
        <DialogClose as-child>
          <Button
            type="button"
            @click="showShare = !showShare"
            variant="secondary"
          >
            Close
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
  <Sheet v-model:open="store.showPricing">
    <SheetTrigger> </SheetTrigger>
    <SheetContent side="right" class="overflow-y-auto">
      <SheetHeader>
        <SheetDescription> </SheetDescription>
      </SheetHeader>
      <PricingSlider />
    </SheetContent>
  </Sheet>
  <Sheet v-model:open="importSqlData">
    <SheetTrigger></SheetTrigger>
    <SheetContent :side="'top'" class="overflow-y-auto">
      <SheetHeader>
        <h1 class="text-center text-lg sm:text-xl items-center py-10 text-bold">
          Import <span class="uppercase">{{ importType }}</span> file or Write
          <span class="uppercase">{{ importType }}</span> file here
        </h1>
      </SheetHeader>
      <div class="flex justify-center items-center">
        <div
          class="grid grid-cols-1 md:grid-cols-3 justify-center space-y-3 items-end gap-2 w-full sm:w-1/2"
        >
          <div class="space-y-2 col-span-1 md:col-span-2">
            <Label class="px-2"
              >Import <span class="uppercase">{{ importType }}</span> File
            </Label>
            <Input type="file" @change="readSql" class="w-full" />
          </div>
          <Button class="mt-2 w-full" @click="generate">Import </Button>
        </div>
      </div>
      <div v-if="errors != ''" class="text-center text-red-600">
        {{ errors }}
      </div>
      <div class="flex item-center justify-center">
        <ClientOnly>
          <!-- {{ table2 }} -->
          <div
            class="border-slate-800 border-[6px] mt-5 rounded-lg w-full sm:w-1/2"
          >
            <MonacoEditor
              v-model="store.sql"
              @change="readSql"
              :options="{
                readOnly: false,
                theme: 'vs-dark',
                fontSize: `${fontSize}px`,
                automaticLayout: true,
              }"
              class="h-[60vh] w-full sm:col-span-1 col-span-full"
              lang="sql"
            />
          </div>
        </ClientOnly>
      </div>
    </SheetContent>
  </Sheet>
  <!-- <Progress :model-value="d" v-if="d>0" /> -->
  <div v-if="loadingoverlay" class="loading-overlay flex gap-2">
    <div class="loading-spinner"></div>
    <h1>Generating Tables ...</h1>
  </div>
  <div v-else class="resize-container h-[95vh] gap-2">
    <div
      class="resize-x mx-2 w-full sm:w-[500px]"
      ref="resizableColumn"
      @mousedown="startResize"
      @mousemove="handleMouseMove"
      @mouseleave="resetCursor"
      v-show="store.codeEditor"
    >
      <ClientOnly>
        <!-- {{ table2 }} -->
        <MonacoEditor
          v-model="dbmlCode"
          :options="{
            readOnly: false,
            theme: 'vs-dark',
            fontSize: `${fontSize}px`,
            automaticLayout: true,
          }"
          class="h-[95vh] w-full sm:col-span-1 col-span-full"
          lang="sql"
        />
      </ClientOnly>
    </div>
    <div
      class="resize-y"
      :class="store.codeEditor ? 'hidden sm:block' : 'col-span-full'"
    >
      <div class="w-full">
        <div class="w-full h-[95vh]">
          <MiniMap pannable zoomable class="hidden sm:block" />
          <!-- {{store.elements}} -->
          <VueFlow
            fit-view-on-init
            @nodeDrag="getDrag"
            @nodeDragStop="getnodeData"
            v-model="elem"
            :apply-default="true"
            :deleteKeyCode="null"
            class="bg-[#F3F5F8] dark:bg-gray-800"
          >
            <template #node-custom="props">
              <CustomNode
                v-bind="props"
                @change="change"
                @update-data="convert"
                @delete-data="deleteTable"
                @add-node="addClone(props.id)"
                :class="props.zIndex > 0 ? 'border-2 border-red-500' : 'border-2 border-transparent'"
              />
            </template>
            <Panel position="bottom-center " class="w-full">
              <form
                @submit.prevent="addButton"
                class="px-4 w-full flex justify-center bottom-5 items-center relative py-1 gap-2"
              >
                <div class="  ">
                  <Input
                    type=""
                    placeholder="Add a table"
                    v-model="newLabel"
                    class="h-7 sm:text-lg w-[160px] sm:w-[251px] z-10 bg-white dark:bg-gray-500 sm:h-10 rounded-xl"
                  >
                  </Input>
                </div>
                <Button class="text-[10px] h-7 sm:h-10 sm:text-xs"
                  >Add <ArrowRightIcon class="w-4 h-4"
                /></Button>
                <Button
                  type="button"
                  class="sm:py-5 bg-cyan-500 px-3 sm:px-4 flex sm:hidden"
                  @click="sendMessage"
                >
                  <Loader2Icon v-if="loadingAI" class="animate-spin" />
                  <MagicWandIcon v-else />
                </Button>
              </form>
            </Panel>
            <Controls
              :position="Position.Right"
              class="top-6 shadow !rounded-lg flex-wrap items-center justify-center bg-white dark:bg-gray-700 w-12"
            >
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.5px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="zoomIn"
                    >
                      <ZoomInIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Zoom In</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.1px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="zoomOut"
                    >
                      <ZoomOutIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Zoom Out</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.1px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="fitView"
                    >
                      <ViewIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Fit View</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      v-if="!isLocked"
                      class="p-[13.1px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="setInter(true)"
                      ><LockIcon class="w-5 h-5" />
                    </ControlButton>

                    <ControlButton
                      v-else
                      class="p-[13.1px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="setInter(false)"
                      ><UnlockIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Lock</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.1px] text-gray-400 border-b-gray-300 border-b hover:text-black dark:hover:text-white"
                      @click="updatePos"
                      ><NetworkIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Sequenced Positions</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.1px] text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="updatePoss"
                    >
                      <ShuffleIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Random Position</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </Controls>
            <Controls
              position="right"
              class="top-[42vh] shadow !rounded-lg flex-wrap items-center justify-center bg-white dark:bg-gray-700 w-12"
            >
              <PopoverRoot v-model:open="exportSqlDataButton">
                <PopoverTrigger>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <ControlButton
                          class="p-[13.5px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                        >
                          <ImportIcon class="w-5 h-5 rotate-180" />
                        </ControlButton>
                      </TooltipTrigger>
                      <TooltipContent side="left">
                        <p>Export</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </PopoverTrigger>
                <PopoverContent
                  class="px-1 space-y-1"
                  side="left"
                  :side-offset="5"
                >
                  <Button class="w-full" @click="exportSql">
                    Export SQL
                  </Button>
                  <!-- <Button class="w-full" @click="exportPdf">
                                Export PDF
                              </Button> -->
                  <Button class="w-full" @click="exportText">
                    Export TEXT
                  </Button>
                  <Button class="w-full" @click="exportJson">
                    Export JSON
                  </Button>
                </PopoverContent>
              </PopoverRoot>

              <PopoverRoot v-model:open="importSqlDataButton">
                <PopoverTrigger>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <ControlButton
                          class="p-[13.5px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                        >
                          <ImportIcon class="w-5 h-5" />
                        </ControlButton>
                      </TooltipTrigger>
                      <TooltipContent side="left">
                        <p>Import</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </PopoverTrigger>
                <PopoverContent
                  class="px-1 space-y-1"
                  side="left"
                  :side-offset="5"
                >
                  <Button class="w-full" @click="importData('mysql')">
                    Import MySQL
                  </Button>
                  <!-- <Button class="w-full" @click="exportPdf">
                                Export PDF
                              </Button> -->
                  <Button class="w-full" @click="importData('postgres')">
                    Import PostgreSQL
                  </Button>
                  <Button class="w-full" @click="importData('dbml')">
                    Import DBML
                  </Button>
                  <Button class="w-full" @click="importData('schemarb')">
                    Import Schemarb
                  </Button>
                  <Button class="w-full" @click="importData('mssql')">
                    Import MSSQL
                  </Button>
                </PopoverContent>
              </PopoverRoot>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.1px] w-full border-b-gray-300 border-b text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="share"
                    >
                      <ShareIcon class="w-5 h-5" />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Share</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger as-child>
                    <ControlButton
                      class="p-[13.1px] w-full border-b-gray-300 rounded-b-lg text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white"
                      @click="saveTable(true)"
                      :disabled="saving"
                      :class="
                        store.saveAvailable ? 'text-gray-800' : 'text-gray-400'
                      "
                    >
                      <SaveIcon v-if="!saving" class="w-5 h-5" />
                      <Loader2
                        v-else
                        class="w-5 h-5 text-gray-400 animate-spin"
                      />
                    </ControlButton>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Save Tables</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </Controls>

            <Background patternColor="#5D6D7E" />
          </VueFlow>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast'
import { importer } from '@dbml/core'
import { MagicWandIcon } from '@radix-icons/vue'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { Background } from '@vue-flow/background'
import { ControlButton, Controls } from '@vue-flow/controls'
import {
  MarkerType,
  Panel,
  Position,
  VueFlow,
  isNode,
  useVueFlow,
} from '@vue-flow/core'
import { MiniMap } from '@vue-flow/minimap'
import throttle from 'lodash/throttle'
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  ImportIcon,
  Loader2,
  Loader2Icon,
  LockIcon,
  NetworkIcon,
  SaveIcon,
  ShareIcon,
  ShuffleIcon,
  UnlockIcon,
  ViewIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from 'lucide-vue-next'
import {
  DialogClose,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from 'radix-vue'
import CustomNode from '~/components/CustomNode.vue'
import { useEditorToGui } from '~/composables/useEditorToGui'
import { useFlowLogic } from '~/composables/useFlowLogic'

const dbmlCode = ref('')

const currentChannel = ref() // Variable to store the current channel
const user = useSupabaseUser()
const elem = ref()
const store = useUserStore() as unknown as {
  user: User | null
  showLogin: boolean
  saveAvailable: boolean
  currentProject: object
  currentCompany: object
  exportPdfData: boolean
  elements: object
  setUser: (user: User) => void
  setProject: (project: any) => void
}
const loadingoverlay = ref(false)
const { chat } = useChatgpt()
const { toast } = useToast()
const {
  showShare,
  importSqlData,
  isLocked,
  newLabel,
  nodes,
  edges,
  saving,
  fitView,
  zoomIn,
  zoomOut,
  setInter,
  addButton,
  addEdge,
  removeEdge,
  updatePos,
  updatePoss,
  exportSql2,
  exportSql,
  exportText2,
  exportText,
  saveTable,
  exportJson2,
  exportJson,
  importFlow,
  updateNodeInternals,
} = useFlowLogic(currentChannel, elem, user, store, dbmlCode)
const { editorToGUI } = useEditorToGui(
  store,
  elem,
  toast,
  fitView,
  updatePoss,
  loadingoverlay
)

const router = useRoute()
const route = useRouter()

const loadingAI = ref(false)

const store2 = useNodeStore()

const showPricing = ref(false)
// const isLocked = ref(true)
const errors = ref('')
const importSqlDataButton = ref(false)
const importType = ref('')
const url = ref('')
useVueFlow({
  maxZoom: 2,
  minZoom: 0.1,
  defaultViewport: { zoom: 1.5 },
})
interface User {
  current_plan?: {
    status: string
  }
}
const client = useSupabaseClient()
let realtimeChannel: RealtimeChannel
const config = useRuntimeConfig()
const exportSqlDataButton = ref(false)
const invitationEmail = ref()
const copied = ref(false)
const copyUrl = () => {
  navigator.clipboard.writeText(`${url.value}`)
  copied.value = true
}
const importData = (type: string) => {
  if (!user.value) {
    store.showLogin = true
  } else {
    errors.value = ''
    importType.value = type
    importSqlData.value = true
    importSqlDataButton.value = false
  }
}
const share = () => {
  if (!user.value) {
    store.showLogin = true
  } else {
    if (store.currentProject) {
      copied.value = false
      url.value =
        config.public.appDomain + '?project=' + store.currentProject.slug
      showShare.value = true
    } else {
      toast({
        title: 'Please select a project to share.',
        description: 'Can not share without any project is selected.',
        variant: 'warning',
      })
    }
  }
}
const { onPaneReady, getNodes, addEdges } = useVueFlow()
const el = ref(store.elements)
const getDrag = throttle((event) => {
  if (currentChannel.value) {
    let id = event.node.id
    let d = event.node.position
    let name = store.user.first_name

    currentChannel.value?.send({
      type: 'broadcast',
      event: MOUSE_EVENT,
      payload: { id, d, name },
    })
  }
}, 100)
const getnodeData = throttle((event) => {
  if (store.elements.find((e: object) => e.id == event.node.id))
    store.elements.find((e: object) => e.id == event.node.id).position =
      event.node.position

  let id = event.node.id
  let d = event.node.position
  let name = null
  try {
    store.saveAvailable = true
    store.elements.map((e: object) => {
      updateNodeInternals([e.id])
    })
    if (currentChannel.value) {
      currentChannel.value.send({
        type: 'broadcast',
        event: MOUSE_EVENT,
        payload: { id, d, name },
      })
    }
    // saveTable(false)
  } catch (error) {
    console.log(error)
  }
}, 100)
const data = ref(['Hey ,,', 'Feeling Lucky ??', 'Ask me anything'])

const message = ref('')
const sqlTodbml = () => {
  dbmlCode.value = store.sql.replace(/"/g, '')
  toast({
    title: 'SQL Imported Successfully',
    variant: 'success',
  })
  console.log(dbmlCode.value)
  editorToGUI(dbmlCode.value)

  store.sql = ''
  store.importSqlData = false
}

onPaneReady(({ fitView }) => {
  fitView({ padding: 0.1, includeHiddenNodes: true, minZoom: 1, maxZoom: 1 })
})
watch(store, () => {
  if (store.projectSwitching == true) {
    saveTable(false)
    fitView()
    store.projectSwitching = false
  }
  if (store.generate == true) {
    editorToGUI(dbmlCode.value)
    store.generate = false
  }
  if (store.projectSwitching) {
    store.projectSwitching = false
    elem.value = store.elements
    setTimeout(() => {
      fitView()
    }, 1400)
  }
  if (store.generateAI) {
    sendMessage()
  }
})

watch(getNodes, (nodes) => {
  nodes.map((element) => {
    element.data.map((column) => {
      if (column.foreignKey) {
        let foreignTable = nodes.find((e) => e.id == column.tableId)
        if (foreignTable) {
          addEdges([
            {
              id: `s-${element.id}&t-${column.tableId}+c-${column.name}`,

              source: column.tableId,
              targetHandle: `s-${element.id}&t-${column.tableId}+c-${column.name}`,
              projectId: store.currentProject ? store.currentProject.id : null,
              target: element.id,
              isEdge: true,
              type: 'smoothstep',
              style: { stroke: '#60A5FA', strokeWidth: 2, height: 2 },
              markerEnd: {
                type: MarkerType.Arrow,
                width: 20,
                height: 20,
                color: '#60A5FA',
              },

              labelBgBorderRadius: 2,
              labelBgStyle: {
                fill: '#00BDD7',
                color: '#fff',
                fillOpacity: 0.7,
              },
              labelStyle: { fill: '#fff', fontWeight: 500 },
              animated: false,
              label: column.name,
            },
          ])
          column.edgeId = `s-${element.id}&t-${column.tableId}+c-${column.name}`
        }
        updateNodeInternals([element.id])
      }
    })
  })
  if (store.currentProject != null) {
    store.currentProject.tables = []
    nodes.map((node) => {
      if (node.projectId == store.currentProject.id) {
        let nodeExists = false
        store.currentProject.tables = store.currentProject.tables.map(
          (table) => {
            let tbl = JSON.parse(table)
            if (tbl.id == node.id) {
              nodeExists = true
              return JSON.stringify(node)
            }
            return table
          }
        )
        if (!nodeExists) {
          store.currentProject.tables.push(JSON.stringify(node))
        }
      }
    })
  }
  // store.elements.map((el)=> updateNodeInternals([el.id]))
})
const dataRead = ref(false)
const generate = () => {
  if (dataRead.value == false) {
    store.sql = importer.import(store.sql, importType.value)
  }
  if (store.sql.length > 0) {
    importSqlData.value = false
    store.importSqlData = true
    sqlTodbml()
  } else {
    toast({
      title: 'No Sql Found.',
      description: 'Please write any sql or upload a sql file first.',
      variant: 'warning',
    })
  }
  dataRead.value = false
}

const readSql = (event: any) => {
  dataRead.value = true
  errors.value = ''
  const selectedFile = event.target.files[0]

  if (selectedFile) {
    const reader = new FileReader()

    reader.onload = () => {
      // Read the content of the file and store it in the fileContent variable
      try {
        store.sql = importer.import(reader.result, importType.value)
      } catch (error) {
        store.sql = reader.result
        errors.value = error
      }
      console.log(store.sql)
    }

    reader.readAsText(selectedFile)
  }
}
const sending = ref(false)

const uniqueId = (id: number, name: string) => {
  let checkingId = `${name}-${id}`
  let check = store.elements?.find((e: object) => e.id == checkingId)
  // console.log(check)
  if (!check) {
    return checkingId
  }
  uniqueId(id + 1, name)

  return checkingId
}

const addClone = (id) => {
  let temp = JSON.stringify(elem.value.find((e) => e.id == id))

  temp = JSON.parse(temp)
  // return true
  temp.id = temp.id + Math.random().toString(36).substring(2, 7)
  temp.label = temp.label + '(Copy)'
  temp.position.x += 100
  temp.position.y -= 100

  const newNode = {
    id: temp.id,
    type: 'custom',
    color: temp.color,
    label: temp.label,
    projectId: store.currentProject ? store.currentProject?.id : null,
    note: '',
    data: temp.data,
    dimensions: temp.dimensions,
    position: temp.position,
  }
  elem.value.push(newNode)
  store.elements.push(newNode)
  let nodeUp = store.elements.find((e) => e.id == newNode.id)
  nodeUp.data.map((e) => {
    if (e.foreignKey) {
      addEdges([
        {
          id: `s-${nodeUp.id}&t-${e.tableId}+c-${e.name}`,
          source: e.tableId,
          targetHandle: `s-${nodeUp.id}&t-${e.tableId}+c-${e.name}`,
          projectId: store.currentProject ? store.currentProject.id : null,
          target: nodeUp.id,
          isEdge: true,
          type: 'smoothstep',
          style: { stroke: '#2F80ED', strokeWidth: 2, height: 2 },
          markerEnd: {
            type: MarkerType.Arrow,
            width: 20,
            height: 20,
            color: '#2F80ED',
          },
          animated: false,
          label: e.name,
          labelBgBorderRadius: 2,
          labelBgStyle: { fill: '#00BDD7', color: '#fff', fillOpacity: 0.7 },
          labelStyle: { fill: '#fff', fontWeight: 500 },
        },
      ])
      e.foreignKey = true
      e.edgeId = `s-${nodeUp.id}&t-${e.tableId}+c-${e.name}`
    }
  })
  convert()
  toast({
    title: 'Table Duplicated Successfully.',
    variant: 'success',
  })
}
const inviteUser = async () => {
  sending.value = true
  let project = await $fetch('/api/project', {
    method: 'post',
    body: {
      slug: store.currentProject.slug,
    },
  })
  if (project) {
    store.currentProject = project
  }
  if (invitationEmail.value === store.user.email) {
    toast({
      title: 'Can not send invitation to your self.',
      description: 'There was a problem with your request.',
      variant: 'warning',
    })
    sending.value = false
    return false
  }
  let msg = {
    personalizations: [
      {
        to: [
          {
            email: invitationEmail.value,
            name: 'Name',
          },
        ],
      },
    ],
    from: {
      email: 'support@dbTools.com',
      name: 'DB Tools',
    },
    subject: 'Project Invitation',
    content: [
      {
        type: 'text/plain',
        value: 'Project Invitation',
      },
      {
        type: 'text/html',
        value: `
          <div style="font-family: 'Arial', sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
            <h1 style="color: #2892f8; text-align: center; font-size:20px">Welcome to Sitemap </h1>
            <h2 style="color: #333333; text-align: center;">Invitation to ${store.currentProject.team.name}</h2>
            <p style="color: #666666; font-size: 16px; text-align: center;">${store.user.first_name} invited you to join on a team named ${store.currentProject.team.name}. To Join this team please follow the given link bellow</p>
           <div style=" display: flex;justify-center:">
            <a href="${config.public.appDomain}?team=${store.currentProject.team.slug}" style="display: inline-block; padding: 10px 20px; background-color: #3498db; color: #ffffff; text-decoration: none; border-radius: 4px; margin-top: 20px;">Join Now</a>
            </div>
          </div>
        `,
      },
    ],
  }
  try {
    const check = await $fetch('/api/team/membercheck', {
      method: 'post',
      body: {
        email: invitationEmail.value,
        teamId: store.currentProject.teamId,
      },
    })
    if (!check) {
      const data = await $fetch('/api/team/email_invite', {
        method: 'post',
        body: msg,
      })
      toast({
        title: 'Invitation Request Sent Successfully',
        variant: 'success',
      })
    } else {
      toast({
        title: 'Uh oh! Something went wrong.',
        description: 'This email user already a member to the team.',
        variant: 'warning',
      })
    }
  } catch (error) {
    toast({
      title: 'Uh oh! Something went wrong.',
      description: 'There was a problem with your request.',
      variant: 'destructive',
    })
  }
  invitationEmail.value = ''
  sending.value = false
}

const elementToDBML = (element) => {
  try {
    if (element.type == 'custom') {
      const tableName = element.label
      if (element.data?.length > 0) {
        const columns = element.data.map((column) => {
          let extra = '['
          let text = `${column.name} ${column.type}`
          let length = ''
          if (column.default !== '') {
            if (extra.length > 3) {
              extra += ','
            }

            extra += `default: '${column.default}'`
          }
          if (column.note !== '') {
            if (extra.length > 3) {
              extra += ','
            }

            extra += `note: '${column.note}'`
          }
          if (column.nullable) {
            if (extra.length > 3) {
              extra += ','
            }
            extra += 'null'
          }
          if (column.unique) {
            if (extra.length > 3) {
              extra += ','
            }
            extra += 'unique'
          }
          if (column.autoincrement && column.type != 'int') {
            toast({
              title: 'Autoincrement not possible.',
              description: 'Please select type int for autoincrement',
              variant: 'warning',
            })
          }
          if (column.autoincrement && column.type == 'int') {
            if (extra.length > 3) {
              extra += ','
            }
            extra += 'increment'
          }

          if (column.foreignKey) {
            let foreignTable = store.elements.find(
              (e) => e.id == column.tableId
            )
            if (foreignTable) {
              if (extra.length > 3) {
                extra += ','
              }
              extra += `ref: > ${foreignTable?.label}.Id`

              updateNodeInternals([column.tableId])
              updateNodeInternals([element.id])
            }
          }
          if (column.lengthVal) {
            length = `(${column.lengthVal})`

            text += ' ' + length
          }
          if (column.primaryKey) text += ` pk`
          if (extra.length > 1) {
            text += ' ' + extra + ']'
          }

          return text
        })

        let note = ''
        if (element.note) {
          note = `Note: "${element.note}"`
        }

        return `Table ${tableName} {
  ${columns.join('\n  ')} ${note}
 } `
      }
    }
  } catch (error) {
    console.log(error)
  }
}

const fontSize = computed(() => {
  if (window.innerWidth < 768) return 10
})

const resizableColumn = ref(null)
const isResizing = ref(false)

const startResize = () => {
  isResizing.value = true
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', stopResize)
}
const handleMouseMove = (event) => {
  if (isResizing.value) {
    const resizableColumnRect = resizableColumn.value.getBoundingClientRect()
    const resizableColumnWidth = event.pageX - resizableColumnRect.left
    resizableColumn.value.style.width = resizableColumnWidth + 'px'
  }
}
const resetCursor = () => {
  if (!isResizing.value) {
    resizableColumn.value.style.cursor = 'ew-resize'
  }
}
const deleteTable = (props) => {
  // showDelete.value = false
  let id = elem.value.findIndex((el) => el.id == props.id)
  let edges = elem.value.filter(
    (e) => e.target == props.id || e.source == props.id
  )
  edges.map((e) => {
    let eid = elem.value.findIndex((el) => el.id == e.id)
    elem.value.splice(eid, 1)
  })
  elem.value.splice(id, 1)
  store.elements = elem.value
  saveTable()
  toast({
    title: 'Table Deleted Successfully.',
    variant: 'success',
  })
}
const stopResize = () => {
  isResizing.value = false
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', stopResize)
}
const getUser = async () => {
  const user2 = await $fetch(`/api/users/${user.value.id}`)
  if (user2) {
    store.setUser(user2)
    if (store.user.current_plan == null) {
      navigateTo('/pricing')
    }
  }
}
const change = (node) => {
  // updateNode(node)
}
onMounted(() => {
  if (!user.value && !store.user) {
    navigateTo('/')
  } else {
    getUser()
   
  }
  store.collaborates = []
  resizableColumn.value.addEventListener('mousedown', startResize)
  if (store.user) {
    if (store.currentProject)
      store.setProject(
        store.user.projects.find((e) => e.id == store.currentProject.id)
      )
    getUser()
    elem.value = store.elements
  }
  if (store.currentProject && store.currentProject.teamId) {
    subscribeToProjectChannel(store.currentProject)
  }
  elem.value = store.elements
})

const sendMessage = async () => {
  let plan = store.pricings.find(
    (e) => e.name == store.user.current_plan?.plan_name
  )
  let response = ''
  if (!store.user) {
    store.showLogin = true
    return true
  } else if (!store.user.current_plan?.status == 'Active') {
    toast({
      title: 'Please Subscribe to use this feature.',
      description:
        'AI generated schema feature is limited to subscribed users only',
      variant: 'warning',
    })
    return true
  } else if (plan.ai_schema_per_month <= store.user.currentMonthTokens) {
    store.generateAI = false
    toast({
      title: 'Maximum AI tokens used .',
      description: `Please upgrade your plan to enable more AI Schema generation Token ${plan.ai_schema_per_month} ${store.user.current_plan?.plan_name}`,
      variant: 'warning',
    })
    return true
  }
  loadingAI.value = true
  message.value = `Generate a Database Markup Language (DBML) representation of a database schema for a app named "${store.currentProject.name}" , details : ${store.currentProject.details} with multiple related tables . Generate full db schema in the given format for the full project :
    Here is an example of how a DBML Table looks like
    Table TodoList 
      {
      id int pk
      title varchar
      user_id int [ ref: > User.Id]
      
    }
    :
    
    
    and this is the current app schema : 
    ${dbmlCode.value}.
    
    Improve this schema by adding more informations.`
  try {
    response = await chat(message.value)
    const data = await $fetch('/api/users/aiToken', {
      method: 'post',
      body: store.user.id,
    })
    if (data) {
      store.user.currentMonthTokens = data.record
    }
  } catch (error) {
    console.log(error)
    toast({
      title: 'Something Went wrong.',
      description: 'Generating Database Schema Using AI Failed',
      variant: 'destructive',
    })
    loadingAI.value = false
    store.generateAI = false
    return true
  }

  // data.value = response

  loadingoverlay.value = true
  setTimeout(() => {
    store.elements = []
    editorToGUI(response)
    loadingoverlay.value = false

    toast({
      title: 'AI DB Schema Generated.',
      description:
        'Generated Database Schema based on your Project name and details Using AI',
      variant: 'success',
    })
  }, 500)
  loadingAI.value = false
  store.generateAI = false
}
const restore = () => {
  let project = store.user.projects.find((e) => e.id == store.currentProject.id)
  if (project) {
    store.setProject(project)
    store.elements.map((e) => updateNodeInternals([e.id]))
  }
  nextTick(() => {
    fitView({ padding: 0.1, includeHiddenNodes: true, minZoom: 1, maxZoom: 1 })
  })
  //  fitView({ padding: 0.1, includeHiddenNodes: true, minZoom: 1, maxZoom: 1 })
}
watch(
  () => store.currentProject,
  (newProject, oldProject) => {
    let email = store.user?.email
    if (newProject?.id !== oldProject?.id) {
      elem.value = store.elements
      if (oldProject) {
        if (currentChannel.value)
          currentChannel.value.send({
            type: 'broadcast',
            event: 'leaving',
            payload: { email },
          })
        store.collaborates = []
        unsubscribeFromProjectChannel(oldProject.id)
      }
      if (newProject && newProject.teamId) {
        subscribeToProjectChannel(newProject.id)
        setTimeout(() => {
          if (currentChannel.value?.state == 'joined') {
            currentChannel.value.send({
              type: 'broadcast',
              event: 'joining',
              payload: { email },
            })
          }
        }, 1500)
      }
      convert()
    }
  }
)
const convert = throttle(() => {
  store.elements.map((e) => updateNodeInternals([e.id]))
  let st = store.elements.filter(isNode)

  st.map((e) => {
    if (e.dragging == false) e.dragging = true
  })
  let table = `// Use DBML to define your database structure \n ${st
    .map(elementToDBML)
    .join('\n\n')}`
  dbmlCode.value = table
}, 500)
watch(
  () => store.elements,
  (newElements, oldElements) => {
    const oldElementsLength = oldElements ? oldElements.length : 0
    const newElementsLength = newElements.length
    // Check if elements length has changed

    if (newElementsLength !== elem.value?.length) {
      elem.value = [...newElements]
    }
    if (!store.projectSwitching) {
      convert()
      setTimeout(() => {
        elem.value.map((el) => updateNodeInternals([el.id]))
      }, 500)
    }
  }
  // , { deep: true, immediate: true }
)

const MOUSE_EVENT = 'cursor'

async function subscribeToProjectChannel(projectId) {
  // Unsubscribe from the current channel if it exists
  if (currentChannel.value) {
    currentChannel.value.unsubscribe()
  }

  // Initialize a new channel based on the project ID
  currentChannel.value = client.channel(projectId, {
    config: {
      presence: {
        key: store.user.email,
      },
    },
  })

  currentChannel.value
    .on('broadcast', { event: MOUSE_EVENT }, (event) => {
      updateData(event)
    })
    .on('broadcast', { event: 'leaving' }, (event) => {
      left(event)
    })
    .on('broadcast', { event: 'tableUpdate' }, (event) => {
      tableUpdate(event)
    })
    .on('broadcast', { event: 'joining' }, (event) => {
      joined(event)
    })

    .subscribe()
  const userStatus = {
    user: store.user.first_name,
    online_at: new Date().toISOString(),
  }

  let email = store.user.email

  const presenceTrackStatus = await currentChannel.value.track(userStatus)

  // })
}

const unsubscribeFromProjectChannel = async (projectId) => {
  // Check if there's an active channel subscription
  if (currentChannel.value && currentChannel.value.subTopic == projectId) {
    // Unsubscribe from the current channel

    const userStatus = {
      user: 'user-1',
      online_at: new Date().toISOString(),
    }
    const presenceTrackStatus = await currentChannel.value.track(userStatus)
    let d = store.user.email
    currentChannel.value.send({
      type: 'broadcast',
      event: 'leaving',
      payload: { d },
    })

    store.collaborates = []

    currentChannel.value.unsubscribe()

    currentChannel.value = null // Reset the current channel reference
  }
}

const updateData = (da) => {
  let ss = store.elements.find((e) => e.id == da.payload.id)
  let se = elem.value.find((e) => e.id == da.payload.id)
  if (ss && se) {
    ss.position = da.payload.d
    ss.movingBy = da.payload.name
    se.position = da.payload.d
    se.movingBy = da.payload.name
  }
}
const tableUpdate = (data) => {
  store.setProject(data.payload.projectData)
  setTimeout(() => {
    elem.value = store.elements
  })
}
const joined = (data) => {
  store.collaborates.push(data.payload.email)
}
const left = (data) => {
  store.collaborates.pop(data.payload.email)
}
definePageMeta({
  // layout: 'custom',
  colorMode: 'light',
})
</script>

<style>
.resize-container {
  display: flex;
}

.resize-x {
  resize: horizontal;
  overflow: auto;
}

.resize-y {
  flex-grow: 1;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8); /* Semi-transparent white background */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensure the loading overlay appears above other elements */
}

.loading-spinner {
  border: 4px solid rgba(0, 0, 0, 0.3); /* Light gray border */
  border-top: 4px solid #3498db; /* Blue border on top */
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite; /* Rotate animation */
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
