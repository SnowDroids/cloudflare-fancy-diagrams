import { useState } from "react";
import type { Node, NodeProps } from "@xyflow/react";
import { Handle, Position } from "@xyflow/react";
import NodeWrapper from "./NodeWrapper";

export type PositionLoggerNodeData = {
  label?: string;
};

export type PositionLoggerNode = Node<PositionLoggerNodeData>;

export default function PositionLoggerNode({
  id,
  positionAbsoluteX,
  positionAbsoluteY,
  data,
}: NodeProps<PositionLoggerNode>) {
  const [isHovered, setIsHovered] = useState(false);
  const x = `${Math.round(positionAbsoluteX)}px`;
  const y = `${Math.round(positionAbsoluteY)}px`;

  return (
    <NodeWrapper id={id}>
      <div 
        className="react-flow__node-default"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ opacity: isHovered ? 1 : 0 }}
      />
      
      {data.label && <div>{data.label}</div>}

      <div>
        {x} {y}
      </div>

      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ opacity: isHovered ? 1 : 0 }}
      />
      </div>
    </NodeWrapper>
  );
}
