import { useToast } from '@/components/ui/toast/use-toast'
import { exporter } from '@dbml/core'
import { Edge, MarkerType, Node,  isNode, useVueFlow } from '@vue-flow/core'
import Elk from 'elkjs/lib/elk.bundled.js'
import { nextTick, ref } from 'vue'
import { useUserStore } from '../stores/userStore'
export function useFlowLogic(
  currentChannel: Ref<any>,
  elem: Ref<any>,
  user: Ref<any>,
  store: unknown,
  dbmlCode: Ref<string>
) {
  
interface Node {
  id: string
  type: string
  dimensions: { width: number; height: number }
  position: { x: number; y: number }
}

interface Edge {
  id: string
  source: string
  target: string
}

  const { toast } = useToast()
  const {
    nodes,
    edges,

    getNodes,
    addNodes,
    addEdges,
    removeEdges,
    fitView,
    zoomIn,
    zoomOut,
    setInteractive,
    updateNodeInternals,
  } = useVueFlow()
  const saving = ref(false)
  const showShare = ref(false)
  const importSqlData = ref(false)
  const isLocked = ref(true)
  const newLabel = ref('')

  const dimensions = ref({ width: 0, height: 0 })
  const exportSqlDataButton = ref(false)
  const setInter = (stat: boolean) => {
    isLocked.value = stat
    setInteractive(isLocked.value)
  }

  const getRandomInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min

  const uniqueId = (id: string, name: string) => {
    let checkingId = `${name}-${id}`
    let check = store.elements.find((e: object) => e.id == checkingId)
    // console.log(check)
    if (!check) {
      return checkingId
    }
    uniqueId(id + 1, name)

    return checkingId
  }

  const addButton = () => {
    if (
      !store.user &&
      store.elements?.filter((e) => e.type == 'custom').length >= 20
    ) {
      store.showPricing = true
      toast({
        title: 'Maximum Table creation limit exceeded.',
        description: 'Please login or sign up to add more tables',
        variant: 'destructive',
      })
      return true
    }
    try {
      if (!user.value || (store.user == null && store.project === '')) {
        store.project = 'Untitled'
      }
      if (user.value != null && store.user && store.currentProject == null) {
        toast({
          title: 'No Project selected.',
          description: 'Please select a project or create new',
          variant: 'destructive',
        })
        return false
      }
      if (store.elements.find((e) => e.label == newLabel.value)) {
        toast({
          title: 'Table name already in use.',
          description: 'Please select a different table name',
          variant: 'destructive',
        })
        return false
      }
      const id = nodes.value.length + 1
      let tableName = ''
      if (store.currentProject != null) {
        tableName = `${store.currentProject.id}_node-${id}`
        let check = uniqueId(id, tableName)
        if (check) {
          tableName = `${store.project}_node-${id + 1}`
        }
      } else {
        tableName = `${store.project}_node-${id}`
        let check = uniqueId(id, `${store.project}_node`)
        if (check) {
          tableName = `${store.project}_node-${id + 1}`
        }
      }
      if (newLabel.value == '') {
        newLabel.value = `table_${id}`
        let check = store.elements.find((e) => e.label == newLabel.value)
        if (check) {
          newLabel.value = `table_${id + 1}`
        }
      }
      let position = {
        x: 0,
        y: 0,
      }
      if (store.elements.length > 0) {
        let nodes = getNodes.value.filter((e) => e.type == 'custom')
        let x = 0
        let y = 0
        let positions = []
        nodes.map((d) => positions.push(d.position))

        let position1 =
          store.elements[
            store.elements.filter((e) => e.type == 'custom').length - 1
          ].position
        positions.map((p) => {
          if (p.x > x) {
            x = p.x
          }
          if (p.y > y) {
            y = p.y
          }
        })

        position.x = x + 350
        position.y = y / 2 + 150
        // position = {
        //   x: getRandomInt(x / nodes.length, y / nodes.length),
        //   y: getRandomInt(y / nodes.length, x / nodes.length),
        // }
      } else {
        position = { x: getRandomInt(600, 800), y: getRandomInt(-600, -800) }
      }
      newLabel.value = newLabel.value.replace(/ /g, '_')

      const newNode = {
        id: tableName,
        type: 'custom',
        color: 'sky-400',
        label: newLabel.value,
        projectId: store.currentProject ? store.currentProject?.id : null,
        note: '',
        data: [
          {
            name: 'Id',
            autoincrement: true,
            type: 'int',
            foreignKey: false,
            primaryKey: true,
            default: '',
            note: '',
          },
        ],
        dimensions: { width: 250, height: 121 },
        position: position,
      }

      // store2.add(newNode)
      // store.add(newNode)
      // store.elements.push(newNode)
      elem.value.push(newNode)
      store.elements = elem.value
      // nextTick(() => {
      //   fitView({ padding: 0.1, includeHiddenNodes: true, minZoom: 1, maxZoom: 1})
      // })
      setTimeout(() => {
        fitView()
      }, 500)

      if (!store.user) {
        store.cachedTable.push(newNode)
      }

      newLabel.value = ''
      if (user.value && store.user) {
        saveTable(false)
      }

      newLabel.value = ''

      // saveTable(false)
      if (store.elements.length < 3) {
        setTimeout(() => {
          fitView()
        }, 1000)
      }

      newLabel.value = ''
    } catch (error) {
      console.log(error)
    }
  }

  const addEdge = (params: Edge) => {
    const newEdge: Edge = {
      ...params,
      type: 'smoothstep',
      markerEnd: {
        type: MarkerType.Arrow,
      },
    }
    addEdges([newEdge])
  }

  const removeEdge = (edge: Edge) => {
    removeEdges([edge])
  }

  const updatePos = async () => {
    try {
      const nodes: Node[] = elem.value.filter((e: any) => e.type === 'custom')
      const edges: Edge[] = elem.value.filter(
        (e: any) => e.type === 'smoothstep'
      )

      const elk = new Elk({
        defaultLayoutOptions: {
          'elk.algorithm': 'layered',
          'elk.direction': 'DOWN',
          'elk.spacing.nodeNode': '100',
          'elk.layered.spacing.nodeNodeBetweenLayers': '150',
        },
      })

      const elkNodes = nodes.map((node) => ({
        id: node.id,
        width: node.dimensions?.width,
        height: node.dimensions?.height,
      }))

      const elkEdges = edges.map((edge) => ({
        id: edge.id,
        sources: [edge.source],
        targets: [edge.target],
      }))

      const layout = await elk.layout({
        id: 'root',
        children: elkNodes,
        edges: elkEdges,
      })

      layout.children?.forEach((elkNode) => {
        const node = nodes.find((node) => node.id === elkNode.id)
        if (node && elkNode.x !== undefined && elkNode.y !== undefined) {
          node.position = { x: elkNode.x + 10, y: elkNode.y }
        }
      })

      nodes.forEach((node) => updateNodeInternals(node.id))

      store.elements = nodes
      elem.value = nodes

      nextTick(() => {
        fitView({
          padding: 0.1,
          includeHiddenNodes: true,
          minZoom: 0.8,
          maxZoom: 0.5,
        })
      })

      fitView()
         await saveTable(false)
      // setTimeout(() => {
      //   saveTable(false)
      // }, 1000)
    } catch (error) {
      console.error('Error updating positions:', error)
    }
  }
  const updatePoss = async () => {
    try {
      const nodes = store.elements?.filter(isNode)
      if (!nodes) return

      const canvasWidth = Math.max(
        dimensions.value.width,
        (nodes.length * 350) / 2
      )
      const canvasHeight = Math.max(
        dimensions.value.height,
        (nodes.length * 350) / 2
      )

      const getRandomPosition = () => ({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
      })

      const checkCollision = (
        newPos: { x: number; y: number },
        existingNodes: any[]
      ) => {
        return existingNodes.some(
          (node) =>
            Math.hypot(newPos.x - node.position.x, newPos.y - node.position.y) <
            300
        )
      }

      const maxAttempts = 200
      const minDistance = 300

      const updatedNodes = nodes.reduce((acc: any[], node: any) => {
        let newPosition
        let attempts = 0
        let bestPosition = null
        let maxDistance = 0

        do {
          newPosition = getRandomPosition()
          attempts++

          const minNodeDistance = Math.min(
            ...acc.map((n: any) =>
              Math.hypot(
                newPosition.x - n.position.x,
                newPosition.y - n.position.y
              )
            ),
            Infinity
          )

          if (minNodeDistance > maxDistance) {
            maxDistance = minNodeDistance
            bestPosition = newPosition
          }

          if (minNodeDistance >= minDistance) break
        } while (attempts < maxAttempts)

        if (attempts >= maxAttempts) {
          console.warn(`Using best available position for node: ${node.id}`)
          newPosition = bestPosition || newPosition
        }

        acc.push({ ...node, position: newPosition })
        return acc
      }, [])

      store.elements = updatedNodes
      elem.value = updatedNodes
      updatedNodes.forEach((e: any) => updateNodeInternals(e.id))

      nextTick(() => {
        fitView({
          padding: 0.2,
          includeHiddenNodes: true,
          minZoom: 0.5,
          maxZoom: 1,
        })
      })

      await saveTable(false)
    } catch (error) {
      console.error('Error in updatePoss:', error)
    }
  }

  const exportSql = () => {
    exportSqlDataButton.value = false
    if (!user.value) {
      store.showLogin = true
    } else {
      if (store.user?.current_plan?.status != 'Active') {
        toast({
          title: 'Only Subscribed users can use this feature.',
          // description: 'To export sql from dbml user must have a subscription plan.',
          variant: 'warning',
        })
        return true
      }
      if (store.currentProject) {
        exportSql2()
      } else {
        toast({
          title: 'Please select a project to export.',
          description: 'Can not export without any project is selected.',
          variant: 'warning',
        })
      }
    }
  }
  const exportPdf = () => {
    exportSqlDataButton.value = false
    if (!user.value) {
      store.showLogin = true
    } else {
      if (store.user?.current_plan?.status != 'Active') {
        toast({
          title: 'Only Subscribed users can use this feature.',
          // description: 'To export sql from dbml user must have a subscription plan.',
          variant: 'warning',
        })
        return true
      }
      if (store.currentProject) {
        store.exportPdfData = true
      } else {
        toast({
          title: 'Please select a project to export.',
          description: 'Can not export without any project is selected.',
          variant: 'warning',
        })
      }
    }
  }
  const exportText = () => {
    exportSqlDataButton.value = false
    if (!user.value) {
      store.showLogin = true
    } else {
      if (store.user?.current_plan?.status != 'Active') {
        toast({
          title: 'Only Subscribed users can use this feature.',
          // description: 'To export sql from dbml user must have a subscription plan.',
          variant: 'warning',
        })
        return true
      }
      if (store.currentProject) {
        exportText2()
      } else {
        toast({
          title: 'Please select a project to export.',
          description: 'Can not export without any project is selected.',
          variant: 'warning',
        })
      }
    }
  }
  const exportJson = () => {
    exportSqlDataButton.value = false
    if (!user.value) {
      store.showLogin = true
    } else {
      if (store.user?.current_plan?.status != 'Active') {
        toast({
          title: 'Only Subscribed users can use this feature.',
          // description: 'To export sql from dbml user must have a subscription plan.',
          variant: 'warning',
        })
        return true
      }
      if (store.currentProject) {
        exportJson2()
      } else {
        toast({
          title: 'Please select a project to export.',
          description: 'Can not export without any project is selected.',
          variant: 'warning',
        })
      }
    }
  }
  const exportSql2 = () => {
    try {
      const sqlContent = exporter.export(dbmlCode.value, 'mysql')
      const blob = new Blob([sqlContent], { type: 'application/sql' })
      // Create a download link
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      link.download = `${store.currentProject?.name}.sql`
      // Append the link to the DOM, trigger a click event, and remove the link
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      store.exportSqlData = false
      toast({
        title: 'SQL Exported Successfully',
        variant: 'success',
      })
    } catch (error) {
      console.log(error)
    }
  }
  const exportText2 = () => {
    try {
      const sqlContent = exporter.export(dbmlCode.value, 'mysql')
      const blob = new Blob([sqlContent], { type: 'application/txt' })
      // Create a download link
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      link.download = `${store.currentProject?.name}.txt`
      // Append the link to the DOM, trigger a click event, and remove the link
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      store.exportTextData = false
      toast({
        title: 'TEXT Exported Successfully',
        variant: 'success',
      })
    } catch (error) {
      console.log(error)
    }
  }
  const exportJson2 = () => {
    try {
      const sqlContent = exporter.export(dbmlCode.value, 'json')
      const blob = new Blob([sqlContent], { type: 'application/json' })
      // Create a download link
      const link = document.createElement('a')
      link.href = window.URL.createObjectURL(blob)
      link.download = `${store.currentProject?.name}.json`
      // Append the link to the DOM, trigger a click event, and remove the link
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      store.exportJsonData = false
      toast({
        title: 'JSON Exported Successfully',
        variant: 'success',
      })
    } catch (error) {
      console.log(error)
    }
  }
  const importFlow = (data: any) => {
    // Logic for importing a flow
  }

  const saveTable = async (showToast: boolean) => {
    store.saving = true
    if (user.value == null || !store.user) {
      store.showLogin = true
    } else {
      saving.value = true
      try {
        store.saveAvailable = false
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
            if (projectData) {
              if (
                currentChannel.value &&
                currentChannel.value?.subTopic == projectData.id
              ) {
                let ss = currentChannel.value.send({
                  type: 'broadcast',
                  event: 'tableUpdate',
                  payload: { projectData },
                })
              }
              store.currentProject = projectData
              let ind = store.user.projects.findIndex(
                (e) => e.id == projectData.id
              )

              if (ind != -1) {
                store.user.projects[ind] = projectData
              }
            }
          }
        }
        if (showToast) {
          toast({
            title: 'Table data saved',
            // description: 'Can not export without any project is selected.',
            variant: 'success',
          })
        }
      } catch (error) {
        console.log(error)
        toast({
          title: 'Something went worng .. ',
          description: 'Can not save the table data , please try again',
          variant: 'warning',
        })
      }
      saving.value = false
    }
    store.saving = false
  }

  return {
    showShare,
    importSqlData,
    isLocked,
    newLabel,
    nodes,
    edges,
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
    saving,
    importFlow,
    updateNodeInternals,
  }
}
