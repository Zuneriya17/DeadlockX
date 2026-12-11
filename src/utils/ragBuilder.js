import { MarkerType } from '@xyflow/react'
import {
  computeResourceVectors,
  getProcessLabel,
  getResourceLabel,
  toNumericValue,
} from './simulatorConfig.js'

const MAX_PER_ROW = 6
const HORIZONTAL_SPACING = 210
const ROW_SPACING_Y = 165
const BIPARTITE_GAP_Y = 210

function getGridPosition(index, totalCount, baseY) {
  const row = Math.floor(index / MAX_PER_ROW)
  const col = index % MAX_PER_ROW
  const itemsInRow = Math.min(MAX_PER_ROW, totalCount - row * MAX_PER_ROW)
  const rowWidth = (itemsInRow - 1) * HORIZONTAL_SPACING
  const x = col * HORIZONTAL_SPACING - rowWidth / 2
  const y = baseY + row * ROW_SPACING_Y
  return { x, y }
}

export function buildRagGraph(config, detectionResult = null) {
  const processCount = config.allocation.length
  const resourceCount = config.totalResources.length
  const { allocated, available } = computeResourceVectors(config)

  const hasDetection = Boolean(detectionResult && detectionResult.valid)
  const deadlockedSet = new Set(
    hasDetection ? detectionResult.deadlockedProcesses : []
  )
  const terminatedSet = new Set(
    hasDetection ? (detectionResult.terminatedProcesses || []) : []
  )

  const resourceRowCount = Math.max(1, Math.ceil(resourceCount / MAX_PER_ROW))
  const processBaseY = (resourceRowCount - 1) * ROW_SPACING_Y + BIPARTITE_GAP_Y

  const nodes = []
  const edges = []

  // Build Resource Nodes (top section)
  for (let j = 0; j < resourceCount; j++) {
    const rLabel = getResourceLabel(j)
    const total = Math.max(0, toNumericValue(config.totalResources[j]) || 0)
    const allocTotal = Math.max(0, allocated[j] || 0)
    const avail = available[j]

    const holders = []
    const requesters = []
    let hasDeadlockedLink = false

    for (let i = 0; i < processCount; i++) {
      const pLabel = getProcessLabel(i)
      const isProcDeadlocked = deadlockedSet.has(pLabel)
      const allocCount = toNumericValue(config.allocation[i][j]) || 0
      const reqCount = toNumericValue(config.request[i][j]) || 0

      if (allocCount > 0) {
        holders.push({
          process: pLabel,
          count: allocCount,
          isDeadlocked: isProcDeadlocked,
        })
        if (isProcDeadlocked) hasDeadlockedLink = true
      }

      if (reqCount > 0) {
        requesters.push({
          process: pLabel,
          count: reqCount,
          isDeadlocked: isProcDeadlocked,
        })
        if (isProcDeadlocked) hasDeadlockedLink = true
      }
    }

    nodes.push({
      id: `resource-${j}`,
      type: 'resourceNode',
      position: getGridPosition(j, resourceCount, 0),
      data: {
        kind: 'resource',
        label: rLabel,
        resourceIndex: j,
        totalInstances: total,
        allocatedInstances: allocTotal,
        availableInstances: avail,
        holders,
        requesters,
        hasDetection,
        hasDeadlockedLink,
      },
    })
  }

  // Build Process Nodes (bottom section)
  for (let i = 0; i < processCount; i++) {
    const pLabel = getProcessLabel(i)
    const isDeadlocked = deadlockedSet.has(pLabel)
    const isTerminated = terminatedSet.has(pLabel)
    const isCompleted = hasDetection && !isDeadlocked && !isTerminated

    const allocations = []
    const requests = []

    for (let j = 0; j < resourceCount; j++) {
      const rLabel = getResourceLabel(j)
      const allocCount = toNumericValue(config.allocation[i][j]) || 0
      const reqCount = toNumericValue(config.request[i][j]) || 0

      if (allocCount > 0) {
        allocations.push({ resource: rLabel, count: allocCount })
      }
      if (reqCount > 0) {
        requests.push({ resource: rLabel, count: reqCount })
      }
    }

    nodes.push({
      id: `process-${i}`,
      type: 'processNode',
      position: getGridPosition(i, processCount, processBaseY),
      data: {
        kind: 'process',
        label: pLabel,
        processIndex: i,
        allocations,
        requests,
        hasDetection,
        isDeadlocked,
        isCompleted,
        isTerminated,
      },
    })
  }

  // Build Allocation Edges (Resource -> Process, solid) and Request Edges (Process -> Resource, dashed)
  for (let i = 0; i < processCount; i++) {
    const pLabel = getProcessLabel(i)
    const isProcDeadlocked = deadlockedSet.has(pLabel)

    for (let j = 0; j < resourceCount; j++) {
      const rLabel = getResourceLabel(j)
      const allocCount = toNumericValue(config.allocation[i][j]) || 0
      const reqCount = toNumericValue(config.request[i][j]) || 0

      if (allocCount > 0) {
        const edgeColor = isProcDeadlocked ? '#FB7185' : '#38BDF8'
        edges.push({
          id: `alloc-r${j}-p${i}`,
          source: `resource-${j}`,
          sourceHandle: 'alloc-out',
          target: `process-${i}`,
          targetHandle: 'alloc-in',
          type: 'default',
          label: `${allocCount}`,
          labelStyle: {
            fill: edgeColor,
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 11,
            fontWeight: 700,
          },
          labelBgStyle: {
            fill: '#160E13',
            fillOpacity: 0.92,
            stroke: '#48232F',
            strokeWidth: 1,
          },
          labelBgPadding: [6, 3],
          labelBgBorderRadius: 6,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 18,
            height: 18,
            color: edgeColor,
          },
          style: {
            stroke: edgeColor,
            strokeWidth: isProcDeadlocked ? 2.8 : 2,
            opacity: hasDetection && !isProcDeadlocked ? 0.45 : 0.95,
          },
          data: {
            edgeType: 'allocation',
            from: rLabel,
            to: pLabel,
            count: allocCount,
            isDeadlockedLink: isProcDeadlocked,
          },
        })
      }

      if (reqCount > 0) {
        const edgeColor = isProcDeadlocked ? '#E11D48' : '#FB7185'
        edges.push({
          id: `req-p${i}-r${j}`,
          source: `process-${i}`,
          sourceHandle: 'req-out',
          target: `resource-${j}`,
          targetHandle: 'req-in',
          type: 'default',
          animated: isProcDeadlocked,
          label: `${reqCount}`,
          labelStyle: {
            fill: edgeColor,
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 11,
            fontWeight: 700,
          },
          labelBgStyle: {
            fill: '#160E13',
            fillOpacity: 0.92,
            stroke: '#48232F',
            strokeWidth: 1,
          },
          labelBgPadding: [6, 3],
          labelBgBorderRadius: 6,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 18,
            height: 18,
            color: edgeColor,
          },
          style: {
            stroke: edgeColor,
            strokeWidth: isProcDeadlocked ? 2.8 : 2,
            strokeDasharray: '6 4',
            opacity: hasDetection && !isProcDeadlocked ? 0.45 : 0.95,
          },
          data: {
            edgeType: 'request',
            from: pLabel,
            to: rLabel,
            count: reqCount,
            isDeadlockedLink: isProcDeadlocked,
          },
        })
      }
    }
  }

  return { nodes, edges }
}
