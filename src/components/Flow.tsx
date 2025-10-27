import { useCallback } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  addEdge,
  useNodesState,
  useEdgesState,
  type OnConnect,
  type Node,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { initialNodes, nodeTypes, type CustomNodeType } from "./nodes";
import { initialEdges, edgeTypes, type CustomEdgeType } from "./edges";
import NodePanel from "./NodePanel";

export default function App() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes as Node[]);
  const [edges, setEdges, onEdgesChange] =
    useEdgesState<CustomEdgeType>(initialEdges);
  const onConnect: OnConnect = useCallback(
    (connection) => {
      // Find the source node to get its border color
      const sourceNode = nodes.find(node => node.id === connection.source);
      const borderColor = (sourceNode?.data as any)?.borderColor || "#3b82f6";
      
      setEdges((edges) => addEdge({
        ...connection,
        type: "dashed-edge",
        animated: true,
        data: { color: borderColor, opacity: 0.8 }
      }, edges));
    },
    [setEdges, nodes]
  );

  return (
    <ReactFlow
      nodes={nodes}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      edges={edges}
      edgeTypes={edgeTypes}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      snapToGrid={true}
      snapGrid={[10, 10]}
      fitView
    >
      <Background />
      <MiniMap />
      <Controls />
      <NodePanel />
    </ReactFlow>
  );
}
