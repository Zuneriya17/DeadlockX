import '@xyflow/react/dist/style.css'

import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from '@xyflow/react'
import { RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { buildRagGraph } from '../../utils/ragBuilder'
import NodeInspectorCard from './NodeInspectorCard'
import ProcessNode from './ProcessNode'
import ResourceNode from './ResourceNode'

const NODE_TYPES = {
  processNode: ProcessNode,
  resourceNode: ResourceNode,
}

function ResourceAllocationGraphInner({ config, detectionResult }) {
  const { fitView } = useReactFlow()
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [selectedNodeId, setSelectedNodeId] = useState(null)
  const [layoutResetCounter, setLayoutResetCounter] = useState(0)

  const prevCountsRef = useRef({ processes: 0, resources: 0, resetCount: -1 })

  const graphData = useMemo(
    () => buildRagGraph(config, detectionResult),
    [config, detectionResult]
  )

  useEffect(() => {
    const processCount = config.allocation.length
    const resourceCount = config.totalResources.length
    const structureChanged =
      prevCountsRef.current.processes !== processCount ||
      prevCountsRef.current.resources !== resourceCount ||
      prevCountsRef.current.resetCount !== layoutResetCounter

    prevCountsRef.current = {
      processes: processCount,
      resources: resourceCount,
      resetCount: layoutResetCounter,
    }

    setNodes((prevNodes) => {
      if (structureChanged || prevNodes.length === 0) {
        return graphData.nodes
      }
      const prevPositions = new Map(
        prevNodes.map((node) => [node.id, node.position])
      )
      return graphData.nodes.map((node) => ({
        ...node,
        position: prevPositions.get(node.id) ?? node.position,
      }))
    })

    setEdges(graphData.edges)

    if (structureChanged) {
      const id = window.requestAnimationFrame(() => {
        fitView({ padding: 0.22, duration: 260 })
      })
      return () => window.cancelAnimationFrame(id)
    }
  }, [
    graphData,
    config.allocation.length,
    config.totalResources.length,
    layoutResetCounter,
    setNodes,
    setEdges,
    fitView,
  ])

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId]
  )

  const handleResetLayout = () => {
    setLayoutResetCounter((c) => c + 1)
  }

  return (
    <div className="space-y-4">
      {/* Graph Canvas Container */}
      <div className="deadlockx-flow relative overflow-hidden rounded-2xl border border-[#48232F] bg-[#100A0D] shadow-xl shadow-black/45">
        {/* Top Overlay Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#48232F] bg-[#160E13]/90 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A99AA0]">
            <span>
              Nodes:{' '}
              <strong className="text-[#FFF1F2]">{nodes.length}</strong>
            </span>
            <span className="text-[#48232F]">|</span>
            <span>
              Edges:{' '}
              <strong className="text-[#FFF1F2]">{edges.length}</strong>
            </span>
            <span className="hidden text-[#48232F] sm:inline">|</span>
            <span className="hidden sm:inline">
              Drag nodes, scroll to zoom, drag background to pan
            </span>
          </div>

          <button
            type="button"
            onClick={handleResetLayout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#48232F] bg-[#24151C] px-3 py-1.5 text-xs font-semibold text-[#FFF1F2] transition-colors hover:border-[#FB7185]/60 hover:bg-[#321C26]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#FB7185]" />
            <span>Reset Layout</span>
          </button>
        </div>

        {/* Interactive React Flow Viewport */}
        <div className="h-[520px] w-full bg-[#100A0D]">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            onPaneClick={() => setSelectedNodeId(null)}
            fitView
            fitViewOptions={{ padding: 0.22 }}
            minZoom={0.35}
            maxZoom={2}
            nodesConnectable={false}
            elementsSelectable
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={22}
              size={1.2}
              color="#48232F"
            />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>
      </div>

      {/* Selected Node Inspector */}
      <NodeInspectorCard
        selectedNode={selectedNode}
        onClear={() => setSelectedNodeId(null)}
      />
    </div>
  )
}

export default function ResourceAllocationGraph({ config, detectionResult }) {
  return (
    <ReactFlowProvider>
      <ResourceAllocationGraphInner
        config={config}
        detectionResult={detectionResult}
      />
    </ReactFlowProvider>
  )
}
