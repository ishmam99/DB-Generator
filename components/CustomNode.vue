<script setup lang="ts">
import { Cross1Icon, FileIcon, PlusIcon, ReaderIcon } from '@radix-icons/vue'
import { Handle, MarkerType, Position, useVueFlow } from '@vue-flow/core'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  Calendar,
  CalendarClock,
  Clock,
  Dot,
  FileDigit,
  FileJson,
  FileTypeIcon,
  Key,
  KeySquare,
  MoreVertical,
  Table2Icon,
} from 'lucide-vue-next'
import {
  DialogClose,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'radix-vue'

import { useToast } from '@/components/ui/toast/use-toast'
import { BinaryIcon, CopyIcon, Loader2, MousePointer2 } from 'lucide-vue-next'
import { ref } from 'vue'
const { toast } = useToast()
const {
  onConnect,
  addEdges,
  findNode,
  removeEdges,
  findEdge,
  getEdges,
  updateNodeInternals,
  updateNodePosition,
} = useVueFlow()
const store = useUserStore()

const props = defineProps(['label', 'id', 'data'])
const emits = defineEmits(['updateData','addNode','deleteData'])
const table = ref({})
const tblName = ref('')
const tblNote = ref('')
const tableData = ref([])
const editTable = ref(false)
const editColumn = ref(false)
const addColumnb = ref(false)
const colors = ref([
  {
    name: 'slate-400',
    value: 'slate-400',
  },
  {
    name: 'gray-400',
    value: 'gray-400',
  },
  {
    name: 'zinc-400',
    value: 'zinc-400',
  },
  {
    name: 'red-400',
    value: 'red-400',
  },
  {
    name: 'amber-400',
    value: 'amber-400',
  },
  {
    name: 'yellow-400',
    value: 'yellow-400',
  },
  {
    name: 'sky-400',
    value: 'sky-400',
  },
  {
    name: 'orange-400',
    value: 'orange-400',
  },
  {
    name: 'lime-400',
    value: 'lime-400',
  },
  {
    name: 'green-400',
    value: 'green-400',
  },
  {
    name: 'emerald-400',
    value: 'emerald-400',
  },
  {
    name: 'teal-400',
    value: 'teal-400',
  },
  {
    name: 'blue-400',
    value: 'blue-400',
  },
  {
    name: 'cyan-400',
    value: 'cyan-400',
  },
  {
    name: 'indigo-400',
    value: 'indigo-400',
  },
  {
    name: 'violet-400',
    value: 'violet-400',
  },
  {
    name: 'purple-400',
    value: 'purple-400',
  },
  {
    name: 'fuchsia-400',
    value: 'fuchsia-400',
  },
  {
    name: 'rose-400',
    value: 'rose-400',
  },
])
const tblDataVal = ref({
  name: '',
  isIndex: false,
  autoincrement: false,
  unique: false,
  type: 'varchar',
  foreignKey: false,
  primaryKey: false,
  default: '',
  tableId: '',
  note: '',
  nullable: false,
  lengthVal: '',
  showExtra: false,
})
const tblDataVal2 = ref({
  name: '',
  isIndex: false,
  autoincrement: false,
  unique: false,
  type: '',
  foreignKey: false,
  primaryKey: false,
  default: '',
  tableId: '',
  note: '',
  nullable: false,
  lengthVal: '',
  showExtra: false,
})
const resetTableData = () => {
  tblDataVal.value = {
    name: '',
    isIndex: false,
    autoincrement: false,
    unique: false,
    type: '',
    foreignKey: false,
    primaryKey: false,
    default: '',
    tableId: '',
    note: '',
    nullable: false,
    lengthVal: '',
    showExtra: false,
  }
}
const selected = () => {}
const currentIndex = ref()
const editC = ref(false)
const openThis = (data, index) => {
  currentIndex.value = index
  editColumn.value = true
  tblDataVal2.value = JSON.parse(JSON.stringify(data))
}
const moveItemUp = (index) => {
  if (index > 0) {
    const itemToMove = table.value.data[index]
    table.value.data.splice(index, 1)
    table.value.data.splice(index - 1, 0, itemToMove)
  }
  emits('updateData')
}

const moveItemDown = (index) => {
  if (index < table.value.data.length - 1) {
    const itemToMove = table.value.data[index]
    table.value.data.splice(index, 1)
    table.value.data.splice(index + 1, 0, itemToMove)
  }
  emits('updateData')
}
const savingColumn = ref(false)
const foreignList = ref()
const types = ref([
  {
    name: 'Text',
    value: 'text',
  },
  {
    name: 'VARCHAR',
    value: 'varchar',
  },
  {
    name: 'Int',
    value: 'int',
  },
  {
    name: 'Date',
    value: 'date',
  },
  {
    name: 'Boolean',
    value: 'boolean',
  },

  {
    name: 'Decimal',
    value: 'decimal',
  },
  {
    name: 'Numeric',
    value: 'numeric',
  },

  {
    name: 'Double',
    value: 'double',
  },

  {
    name: 'Float',
    value: 'float',
  },
  {
    name: 'Tiny Int',
    value: 'tinyint',
  },
  {
    name: 'BIG Int',
    value: 'bigint',
  },

  {
    name: 'Time',
    value: 'time',
  },
  {
    name: 'TimeStamp',
    value: 'timestamp',
  },
  {
    name: 'DateTime',
    value: 'datetime',
  },
  {
    name: 'JSON',
    value: 'json',
  },
  {
    name: 'ENUM',
    value: 'enum',
  },
])
const sourceHandleStyleA = computed(() => ({
  filter: 'invert(100%)',
  top: '10px',
}))
const foreign = computed(() => {
  let foreignValue = false
  table.value?.data?.map((e) => {
    if (e.foreignKey == true) {
      foreignValue = true
    }
  })
  return foreignValue
})
const foreignKeys = computed(() => {
  let list = table.value?.data?.map((element, index) => ({
    index: index,
    ...element,
  }))
  let val = table.value?.note == '' ? 60 : 90
  list = list?.filter((e) => e.foreignKey === true)
  let list2 = list?.map((e) => ({
    style: {
      padding: '1px',
      top: `${val + e.index * 30}px`,
      backgroundColor: '#00BDD7',
      opacity: '30%',
      display: foreign.value ? 'block' : 'none',
    },
    table: findNode(e.tableId),
    ...e,
  }))

  return list2
})

const thisTable = computed(() => {
  let t = findNode(table.value.id)
  return t
})
const deleteTable = () => {
  showDelete.value = false
  let id = store.elements.findIndex((el) => el.id == props.id)

  store.elements.splice(id, 1)
  // saveTable()
  toast({
    title: 'Table Deleted Successfully.',
    variant: 'success',
  })
  emits('deleteData')
}

const sourceHandleStyleC = computed(() => ({
  padding: '1px',
  top: '80px',
  backgroundColor: '#00BDD7',
  opacity: '30%',
  display: foreign.value ? 'block' : 'none',
}))
const isOpen = ref(false)
const sourceHandleStyleD = computed(() => ({
  padding: '10px',
  top: table.value?.note !== '' ? '95px' : '60px',
  left: '-15px',
  backgroundColor: 'rgb(137, 247, 252 , 17%)',
  opacity: '100%',
  display: checkEdges.value ? 'block' : 'none',
  border: '2px solid',
  borderColor: '#60A5FA',
}))
const checkEdges = computed(() => {
  let forgn = false
  getEdges.value.map((e) => {
    if (e.source == props.id) forgn = true
  })

  return forgn
})

const copyTable = () => {
   emits('addNode')
 
}
const updateColumn = (table1, index) => {
  savingColumn.value = true
  try {
    setTimeout(() => {
      if (
        table.value.data[index].tableId != tblDataVal2.value.tableId &&
        (tblDataVal2.value.type == 'int' || tblDataVal2.value.type == 'bigint')
      ) {
        tblDataVal2.value.foreignKey = true
        let edge = store.elements.findIndex(
          (e) => e.id == tblDataVal2.value.edgeId
        )
        removeEdges([tblDataVal2.value.edgeId])
        store.elements.splice(edge, 1)
        addEdges([
          {
            id: `s-${table.value.id}&t-${tblDataVal2.value.tableId}+c-${tblDataVal2.value.name}`,
            source: tblDataVal2.value.tableId,
            targetHandle: `s-${table.value.id}&t-${tblDataVal2.value.tableId}+c-${tblDataVal2.value.name}`,
            projectId: store.currentProject ? store.currentProject.id : null,
            target: table.value.id,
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
            label: tblDataVal2.value.name,
            labelBgBorderRadius: 2,
            labelBgStyle: { fill: '#00BDD7', color: '#fff', fillOpacity: 0.7 },
            labelStyle: { fill: '#fff', fontWeight: 500 },
          },
        ])
        tblDataVal2.value.foreignKey = true
        tblDataVal2.value.edgeId = `s-${table.value.id}&t-${tblDataVal2.value.tableId}+c-${tblDataVal2.value.name}`
      } else if (tblDataVal2.value.tableId && tblDataVal2.value.type != 'int') {
        tblDataVal2.value.foreignKey = false
        tblDataVal2.value.tableId = null
        removeEdges([tblDataVal2.value.edgeId])
        let edge = store.elements.findIndex(
          (e) => e.id == tblDataVal2.value.edgeId
        )
        store.elements.splice(edge, 1)
      }

      table.value.data[index] = tblDataVal2.value
      savingColumn.value = false
      store.update(table.value.id, table.value)

      toast({
        title: 'Column Updated Successfully.',
        variant: 'success',
      })

      saveTable()
      editColumn.value = false
      emits('updateData')
    }, 1000)
  } catch (error) {
    toast({
      title: 'Something Went wrong.',
      description: 'Please try again later',
      variant: 'destructive',
    })
  }
}
const showDelete = ref(false)
const updateTable = () => {
  savingColumn.value = true
  try {
    setTimeout(() => {
      savingColumn.value = false
      store.update(table.value.id, table.value)
      //  store.addTableData(table1.id,table1)
      toast({
        title: 'Table Updated Successfully.',
        variant: 'success',
      })

      saveTable()
      editTable.value = false
    }, 1000)
    emits('updateData')
  } catch (error) {
    toast({
      title: 'Something Went wrong.',
      description: 'Please try again later',
      variant: 'destructive',
    })
  }
}
const getTables = computed(() => {
  const data = store.elements.filter(
    (el) => el.id !== props.id && el.type === 'custom'
  )
  return data
})
const getTablesUpdate = computed(() => {
  const data = store.elements.filter(
    (el) =>
      el.id !== props.id &&
      el.type === 'custom' &&
      !table.value.data.some((item2) => el.id === item2.tableId)
  )
  return data
})
const myTable = computed(() => {
  return store.elements.find((el) => el.id === props.id)
})
const deleteColumn = (index) => {
  try {
    if (table.value.data[index].foreignKey == true) {
      let edge = `s-${props.id}&t-${table.value.data[index].tableId}`
      let id = store.elements.find((el) => el.id == edge)
      removeEdges([table.value.data[index].edgeId])
      setTimeout(() => {
        toast({
          title: 'Column deleted Successfully.',
          variant: 'success',
        })
      }, 1000)
    }

    table.value.data.splice(index, 1)
    saveTable()
    editColumn.value = false
    emits('updateData')
  } catch (error) {
    console.log(error)
    toast({
      title: 'Something Went wrong.',
      description: 'Please try again later',
      variant: 'destructive',
    })
  }
}
const addColumn = (element) => {
  savingColumn.value = true
  try {
    if (element.name === '') {
      element.name = `col_name_${table.value.data.length}`
    }
    if (element.type === '') {
      element.type = 'int'
    }
    setTimeout(() => {
      if (element.tableId && element.foreignKey == false) {
        addEdges([
          {
            id: `s-${props.id}&t-${element.tableId}+c-${element.name}`,
            source: element.tableId,
            targetHandle: `s-${props.id}&t-${element.tableId}+c-${element.name}`,
            projectId: store.currentProject ? store.currentProject.id : null,
            target: props.id,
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
            label: element.name,
            labelBgBorderRadius: 2,
            labelBgStyle: { fill: '#00BDD7', color: '#fff', fillOpacity: 0.7 },
            labelStyle: { fill: '#fff', fontWeight: 500 },
          },
        ])
        element.foreignKey = true
        element.edgeId = `s-${props.id}&t-${element.tableId}+c-${element.name}`
        let project = store.currentProject
        store.currentProject = null
        store.currentProject = project
        setTimeout(() => {
          updateNodeInternals([element.tableId])
          updateNodeInternals([props.id])
        }, 500)
      }
      table.value.data.push(element)
      resetTableData()
      store.update(props.id, table.value)
      toast({
        title: 'Column added Successfully.',
        variant: 'success',
      })

      saveTable()
      savingColumn.value = false
      addColumnb.value = false
    }, 500)
    emits('updateData')
  } catch (error) {
    toast({
      title: 'Something Went wrong.',
      description: 'Please try again later',
      variant: 'destructive',
    })
  }
}
const user = useSupabaseUser()
const saveTable = async () => {
  store.saving = true
  if (user.value == null || !store.user) {
    // store.showLogin = true
    return true
  } else {
    try {
      store.saveAvailable = false
      props.data.map((e, index) => (e = tableData.value[index]))
      // props.data = tableData.value
      if (store.user && user.value != null) {
        let dataTable = []
        let pos = []
        store.elements.map((el) => {
          if (el.projectId == store.currentProject?.id) {
            pos.push(el.position)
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
        }
      }
    } catch (error) {
      console.log(error)
    }
  }
  store.saving = false
  emits('updateData')
}

onMounted(() => {
  tableData.value = props.data
  if (store.elements) {
    table.value = store.elements.find((el) => el.id === props.id)
    if (table.value) {
      table.value.data.map((d) => {
        var parts = d.type.split('(')
        if (parts.length > 1) {
          d.length = parseInt(parts[1].replace(')', ''))
          d.type = parts[0]
        }
      })
      table.value.data = tableData.value
    }
    if(table.value.color == null)
    {
      table.value.color = 'blue-400'
    }
  }
})
watch(
  () => props,
  () => {
    tableData.value = props.data
    if (store.elements) {
      table.value = store.elements.find((el) => el.id === props.id)

      if (table.value) {
        table.value.data.map((d) => {
          var parts = d.type.split('(')
          if (parts.length > 1) {
            d.length = parseInt(parts[1].replace(')', ''))
            d.type = parts[0]
          }
        })

        table.value.data = tableData.value
      }
    }
  },
  {
    deep: true,
  }
)
watch(
  () => foreignKeys.value,
  (newForeignKeys, oldForeignKeys) => {
    if (newForeignKeys && oldForeignKeys) {
      newForeignKeys.forEach((foreignKey, index) => {
        if (
          index != 0 &&
          foreignKey?.tableId != oldForeignKeys[index]?.tableId
        ) {
          removeEdges([
            `s-${table.value.id}&t-${oldForeignKeys[index]?.tableId}`,
          ])
        }
        const positionX = foreignKey?.table?.position?.x

        if (positionX !== undefined) {
        }

        updateNodeInternals([foreignKey.tableId])
        updateNodeInternals([table.value.id])
      })
    }
  }
)

// watchEffect(() => {

//  if(editTable.value || editColumn.value || addColumnb.value)
//  {

//   store.saveNow = false
//   }
//  else {

//        store.saveNow = true
//   }

// })
</script>
<template>
 
  <div
    v-if="table"
    class="rounded-lg bg-white dark:bg-slate-600 shadow-lg border-t-[6px]"
    :class="
      foreign
        ? `border-blue-500 border-2 border-t-${table.color}`
        : `border-t-${table.color}`
    "
  >
    <Handle
      id="d"
      type="source"
      :position="Position.Left"
      :style="sourceHandleStyleD"
    >
      <KeySquare
        class="w-3 h-3 text-blue-500 dark:text-blue-200 fixed top-1 left-1"
        :shape="'square'"
      />
    </Handle>
    <!-- {{foreignKeys[2].style}} -->
    <Handle
      v-for="foreign in foreignKeys"
      :id="foreign.edgeId"
      type="target"
      :position="
        foreign.table?.position.x > thisTable?.position.x
          ? Position.Right
          : Position.Left
      "
      :style="foreign.style"
      class="hello"
    />
    <div
      v-if="table?.movingBy"
      class="fixed top-0 right-[-50px] text-sm text-green-500 items-center flex gap-1"
    >
      <MousePointer2 class="w-4 h-4" /> {{ table?.movingBy }}
    </div>

    <div class="flex gap-1 border-b px-2 items-center">
      <div class="w-full px-1 py-2 flex justify-between">
        <PopoverRoot v-model:open="editTable">
          <div
            aria-label="Update dimensions"
            class="flex items-center"
          >
            <div class="text-sm flex items-center gap-1">
              <Table2Icon
                class="w-3 h-3 text-blue-500 dark:text-blue-200 font-semibold"
              />

              <p class="text-sm text-start pb-1 px-2 truncate w-[170px]">
                {{ table?.label }}
              </p>
            </div>
          </div>

          <PopoverTrigger
            aria-label="Update dimensions"
            class="flex items-center gap-3"
          >
            <!-- <MagicWandIcon class="w-3 h-3" /> -->
            <MoreVertical class="w-3 h-3" />
          </PopoverTrigger>

          <PopoverPortal>
            <PopoverContent
              side="right"
              :side-offset="5"
              class="rounded-lg p-5 w-[350px] bg-white dark:bg-gray-500 shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2)] focus:shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2),0_0_0_2px_theme(colors.green7)] will-change-[transform,opacity] data-[state=open]:data-[side=top]:animate-slideDownAndFade data-[state=open]:data-[side=right]:animate-slideLeftAndFade data-[state=open]:data-[side=right]:animate-slideUpAndFade data-[state=open]:data-[side=left]:animate-slideRightAndFade border-t-[6px]"
              :class="`border-t-${table.color}`"
            >
              <SheetHeader>
                <SheetTitle>Table Update</SheetTitle>
                <!-- <SheetDescription>
              Make changes to your table here. Click save when you're done.
            </SheetDescription> -->
              </SheetHeader>
              <div class="grid gap-4 py-4">
                <div class="flex flex-wrap items-center gap-4">
                  <Label for="name" class="text-right"> Table Name </Label>
                  <Input
                    id="name"
                    v-model="table.label"
                    class="col-span-3 dark:bg-slate-300 dark:text-gray-600"
                  />
                </div>

                <div class="flex flex-wrap items-center gap-4">
                  <Label for="name" class="text-right"> Table Color</Label>
                  <!-- <span :class="`bg-${table.color} text-${table.color}`" class="w-5 h-5 p-5 hidden ring-blue-500 dark:ring-white rounded-full"></span> -->
                  <div
                    class="gap-1 grid w-full grid-cols-10 px-2 py-1 rounded-md justify-start"
                  >
                    <div
                      v-for="(color, index) in colors"
                      :key="index"
                      @click="table.color = color.value"
                      :class="
                        table.color === color.value
                          ? `ring-2 p-1 ring-blue-700 bg-${color.value}`
                          : `bg-${color.value}`
                      "
                      class="w-5 h-5 rounded cursor-pointer"
                    ></div>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-4">
                  <Label for="username" class="text-right">
                    Note for the table
                  </Label>
                  <Textarea
                    v-model="table.note"
                    class="dark:bg-slate-300 dark:text-gray-600"
                  />
                </div>
              </div>
              <!-- <PopoverClose>Cancel</PopoverClose> -->
              <div class="flex justify-between item-center">
                <Dialog v-model:open="showDelete">
                  <DialogTrigger as-child class="flext justify-end">
                    <Button
                      variant="outline"
                      class="bg-red-400 text-white hover:bg-red-600 hover:text-white"
                    >
                      Delete
                    </Button>
                  </DialogTrigger>
                  <DialogContent class="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Delete table!</DialogTitle>
                      <DialogDescription>
                        Deleting table will remove all foreign key relationship
                        with current table.
                      </DialogDescription>
                    </DialogHeader>
                    <div class="grid gap-4 py-4">
                      <Label class="text-3xl text-center">Are you sure ?</Label>
                    </div>
                    <DialogFooter>
                      <DialogClose> <Button> Cancel </Button></DialogClose>
                      <Button
                        class="bg-red-500 hover:bg-red-600 text-white hover:text-white"
                        @click="$emit('deleteData',table)"
                      >
                        Delete
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Button @click="updateTable" class="" :disabled="savingColumn"
                  ><Loader2 v-if="savingColumn" class="animate-spin" />
                  Save</Button
                >
              </div>
              <PopoverClose
                class="h-[25px] w-[25px] inline-flex items-center justify-center text-grass11 absolute top-[5px] right-[5px]"
                aria-label="Close"
              >
                <Cross1Icon />
              </PopoverClose>
              <PopoverArrow class="fill-white" />
            </PopoverContent>
          </PopoverPortal>
        </PopoverRoot>
      </div>
      <CopyIcon class="w-4 h-4" @click="copyTable()" />
    </div>
    <div class="flex items-center px-3 h-[30px] py-3" v-if="table?.note !== ''">
      <FileIcon class="text-blue-500 dark:text-blue-200" />
      <p class="text-[9px] px-2 truncate w-[200px]">{{ table?.note }}</p>
    </div>
    <div class="bg-gray-100 dark:bg-gray-500 w-[250px] rounded-b-md">
      <div
        v-for="(tblData, index) in table?.data"
        :key="index"
        class="px-2 py-1 border-t w-full flex h-[30px] items-center justify-between"
      >
        <PopoverRoot :open="editColumn && currentIndex == index">
          <div class="flex justify-between items-center gap-2 w-[90%]">
            <PopoverTrigger
              @click="openThis(tblData, index)"
              class="w-full"
              aria-label="Update dimensions"
            >
              <div class="flex justify-between px-1 w-full">
                <div class="flex gap-1 items-center w-full">
                  <KeySquare
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                    v-if="tblData.primaryKey === true"
                    :shape="'square'"
                  />

                  <Key
                    v-else-if="tblData.foreignKey === true"
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <CalendarClock
                    v-else-if="tblData.type === 'datetime'"
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <Calendar
                    v-else-if="tblData.type === 'date'"
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <FileJson
                    v-else-if="tblData.type === 'json'"
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <BinaryIcon
                    v-else-if="tblData.type === 'boolean'"
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <Clock
                    v-else-if="
                      tblData.type === 'timestamp' || tblData.type === 'time'
                    "
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <FileTypeIcon
                    v-else-if="
                      tblData.type === 'varchar' ||
                      tblData.type === 'text' ||
                      tblData.type === 'enum'
                    "
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <FileDigit
                    v-else-if="
                      tblData.type === 'int' ||
                      tblData.type === 'decimal' ||
                      tblData.type === 'numeric' ||
                      tblData.type === 'tinyint' ||
                      tblData.type === 'bigint' ||
                      tblData.type == 'double'
                    "
                    class="w-3 h-3 text-blue-500 dark:text-blue-200"
                  />
                  <Dot v-else class="w-3 h-3 text-neutral-50 text-opacity-0" />

                  <p
                    class="w-28 text-xs flex text-start font-medium truncate ..."
                  >
                    {{ tblData.name }}
                    <span v-if="tblData.lengthVal && tblData.lengthVal != ''"
                      >({{ tblData.lengthVal }})</span
                    >
                    <span
                      v-if="tblData.nullable"
                      class="text-xs text-gray-400 pl-2"
                      >null </span
                    ><ReaderIcon v-if="tblData.isIndex" />
                  </p>
                </div>
                <p class="text-xs text-end">{{ tblData.type }}</p>
              </div>
            </PopoverTrigger>

            <PopoverPortal>
              <PopoverContent
                side="right"
                :side-offset="25"
                class="rounded p-5 w-[350px] dark:bg-slate-700 bg-white shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2)] focus:shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2),0_0_0_2px_theme(colors.green7)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-105 data-[state=open]:zoom-in-105 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 border-t-[6px]"
                :class="`border-t-${table.color}`"
              >
                <div class="text-xs space-y-2">
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <Label class="text-xs py-2">Name</Label>
                      <Input
                        class="px-1 py-1 text-xs"
                        v-model="tblDataVal2.name"
                      />
                    </div>
                    <div>
                      <Label class="text-xs py-2">Type</Label>
                      <Select
                        v-model="tblDataVal2.type"
                        class="overflow-y-scroll"
                      >
                        <SelectTrigger class="p-1 w-full overflow-hidden">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup v-for="data in types">
                            <SelectItem :value="data.value">
                              {{ data.name }}
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label class="text-xs py-2">Length</Label>
                      <Input
                        class="px-1 py-1 text-xs"
                        v-model="tblDataVal2.lengthVal"
                      />
                    </div>
                    <div>
                      <Label class="text-xs py-2">Default</Label>
                      <Input
                        class="px-1 py-1 text-xs"
                        v-model="tblDataVal2.default"
                      />
                    </div>

                    <div
                      v-if="
                        (tblDataVal2.type == 'int' ||  tblDataVal2.type == 'bigint') && tblDataVal2.name != 'Id'
                      "
                    >
                      <Label class="text-xs py-2">Foreign Key</Label>
                      <Select
                        v-model="tblDataVal2.tableId"
                        :disabled="
                          (!tblDataVal2.foreignKey &&
                            tblDataVal2.type != 'int') ||
                          tblDataVal2.name == 'Id'
                        "
                        class="w-full overflow-y-scroll"
                      >
                        <SelectTrigger class="w-full">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>

                        <SelectContent @change="selected" class="w-full">
                          <SelectGroup v-for="data in getTables">
                            <SelectItem :value="data.id">
                              {{ data.label }}
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label class="text-xs py-2">Notes</Label>
                      <Input
                        class="px-1 py-1 text-xs"
                        v-model="tblDataVal2.note"
                      />
                    </div>
                  </div>
                  <Separator />
                  <div class="grid grid-cols-2 gap-3">
                    <div class="flex items-center justify-between">
                      <Label class="text-xs py-2">Index</Label>
                      <Switch
                        @click="tblDataVal2.isIndex = !tblDataVal2.isIndex"
                        :checked="tblDataVal2.isIndex"
                      />
                    </div>

                    <div
                      v-if="tblDataVal2.name != 'Id'"
                      class="flex items-center justify-between"
                    >
                      <Label class="text-xs py-2">Unique</Label>
                      <Switch
                        @click="tblDataVal2.unique = !tblDataVal2.unique"
                        :checked="tblDataVal2.unique"
                      />
                    </div>
                    <div
                      v-if="tblDataVal2.name != 'Id'"
                      class="flex items-center justify-between"
                    >
                      <Label class="text-xs py-2">Nullable</Label>
                      <Switch
                        @click="tblDataVal2.nullable = !tblDataVal2.nullable"
                        :checked="tblDataVal2.nullable"
                      />
                    </div>
                    <div class="flex col-span-1 items-center justify-between">
                      <Label class="text-xs py-2">Auto Incremenet</Label>
                      <Switch
                        @click="
                          tblDataVal2.autoincrement = !tblDataVal2.autoincrement
                        "
                        :checked="tblDataVal2.autoincrement"
                      />
                    </div>
                  </div>
                  <Separator />
                  <div class="flex justify-between">
                    <!-- <PopoverClose>Cancel</PopoverClose> -->
                    <div class="flex justify-between w-full">
                      <Button
                        class="bg-red-500 hover:bg-red-600 text-white hover:text-white"
                        @click="deleteColumn(index)"
                      >
                        Delete
                      </Button>
                      <Button
                        :disabled="savingColumn"
                        @click="updateColumn(table, index)"
                        class=""
                      >
                        <Loader2 v-if="savingColumn" class="animate-spin" />
                        <span v-if="!savingColumn"> Save changes </span>
                        <span v-else>Saving</span>
                      </Button>
                    </div>
                  </div>
                </div>
                <PopoverClose
                  class="h-[25px] w-[25px] inline-flex items-center justify-center text-grass11 absolute top-[5px] right-[5px]"
                  aria-label="Close"
                >
                  <Cross1Icon />
                </PopoverClose>
                <PopoverArrow class="fill-white" />
              </PopoverContent>
            </PopoverPortal>
          </div>
        </PopoverRoot>
        <div class="flex items-end mt-[2px]" v-if="!tblData.primaryKey">
          <button
            @click="moveItemUp(index)"
            v-if="index > 1"
            :disabled="index === 0"
            class="hover:bg-sky-100 rounded text-blue-300 hover:text-blue-600"
          >
            <ArrowUpIcon class="w-3 h-3" />
          </button>
          <button
            @click="moveItemDown(index)"
            :disabled="index === table.data.length - 1"
            class="hover:bg-sky-100 rounded text-blue-300 hover:text-blue-600"
          >
            <ArrowDownIcon class="w-3 h-3" />
          </button>
        </div>
      </div>
      <PopoverRoot v-model:open="addColumnb">
        <PopoverTrigger
          class="w-full bottom-0 relative content-end rounded-b-lg rounded-t-none grid"
        >
          <Button
            class="bg-white dark:bg-slate-300 text-xs h-auto mt-1 text-blue-500 dark:text-blue-900 hover:bg-white w-full rounded-t-none rounded-b-md border-none shadow-none py-3"
          >
            <PlusIcon /> Add Column
          </Button>
        </PopoverTrigger>
        <!--  <Separator /> -->
        <PopoverPortal>
          <PopoverContent
            side="right"
            :side-offset="5"
            class="rounded p-5 w-[350px] dark:bg-slate-700 bg-white shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2)] focus:shadow-[0_10px_38px_-10px_hsla(206,22%,7%,.35),0_10px_20px_-15px_hsla(206,22%,7%,.2),0_0_0_2px_theme(colors.green7)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-105 data-[state=open]:zoom-in-105 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 border-t-[6px]"
            :class="`border-t-${table.color}`"
          >
            <div class="text-xs space-y-2">
              <Label>Add Column</Label>
              <Separator class="h-[2px]" />
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <Label class="text-xs py-2">Name</Label>
                  <Input class="px-1 py-1 text-xs" v-model="tblDataVal.name" />
                </div>
                <div>
                  <Label class="text-xs py-2">Type</Label>
                  <Select
                    v-model="tblDataVal.type"
                    class="overflow-y-scroll"
                    :disabled="tblDataVal.foreignKey"
                  >
                    <SelectTrigger class="p-1 w-full overflow-hidden">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup v-for="data in types">
                        <SelectItem :value="data.value">
                          {{ data.name }}
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label class="text-xs py-2">Length</Label>
                  <Input
                    class="px-1 py-1 text-xs"
                    v-model="tblDataVal.lengthVal"
                  />
                </div>
                <div>
                  <Label class="text-xs py-2">Default</Label>
                  <Input
                    class="px-1 py-1 text-xs"
                    v-model="tblDataVal.default"
                  />
                </div>

                <div>
                  <Label class="text-xs py-2">Foreign Key</Label>
                  <Select
                    v-model="tblDataVal.tableId"
                    :disabled="tblDataVal.type !== 'int' && tblDataVal.type !== 'bigint'"
                    class="w-full overflow-y-scroll"
                  >
                    <SelectTrigger class="w-full">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>

                    <SelectContent @change="selected" class="w-full">
                      <SelectGroup v-for="data in getTables">
                        <SelectItem :value="data.id">
                          {{ data.label }}
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label class="text-xs py-2">Notes</Label>
                  <Input class="px-1 py-1 text-xs" v-model="tblDataVal.note" />
                </div>
              </div>
              <Separator />
              <div class="grid grid-cols-2 gap-3">
                <div class="flex items-center justify-between">
                  <Label class="text-xs py-2">Index</Label>
                  <Switch
                    @click="tblDataVal.isIndex = !tblDataVal.isIndex"
                    :checked="tblDataVal.isIndex"
                  />
                </div>

                <div class="flex items-center justify-between">
                  <Label class="text-xs py-2">Unique</Label>
                  <Switch
                    @click="tblDataVal.unique = !tblDataVal.unique"
                    :checked="tblDataVal.unique"
                  />
                </div>
                <div class="flex items-center justify-between">
                  <Label class="text-xs py-2">Nullable</Label>
                  <Switch
                    @click="tblDataVal.nullable = !tblDataVal.nullable"
                    :checked="tblDataVal.nullable"
                  />
                </div>
                <div class="flex col-span-1 items-center justify-between">
                  <Label class="text-xs py-2">Auto Incremenet</Label>
                  <Switch
                    :disabled="tblDataVal.primaryKey"
                    @click="
                      tblDataVal.autoincrement = !tblDataVal.autoincrement
                    "
                    :checked="tblDataVal.autoincrement"
                  />
                </div>
              </div>
              <Separator />
              <div class="flex justify-between">
                <PopoverClose>Cancel</PopoverClose>
                <Button
                  :disabled="savingColumn"
                  @click="addColumn(tblDataVal)"
                  class=""
                >
                  <Loader2 v-if="savingColumn" class="animate-spin" />
                  <span v-if="!savingColumn"> Save changes </span>
                  <span v-else>Saving</span>
                </Button>

                <!-- <Button>Save</Button> -->
              </div>
            </div>
            <PopoverClose
              class="h-[25px] w-[25px] inline-flex items-center justify-center text-grass11 absolute top-[5px] right-[5px]"
              aria-label="Close"
            >
              <Cross1Icon />
            </PopoverClose>
            <PopoverArrow class="fill-white" />
          </PopoverContent>
        </PopoverPortal>
      </PopoverRoot>
    </div>
  </div>
</template>
