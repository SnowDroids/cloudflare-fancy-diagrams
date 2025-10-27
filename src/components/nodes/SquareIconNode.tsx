import { useState } from "react";
import type { Node, NodeProps } from "@xyflow/react";
import { Handle, Position } from "@xyflow/react";
import NodeWrapper from "./NodeWrapper";

export type SquareIconNodeData = {
  label?: string;
  icon?: string;
  borderColor?: string;
  backgroundColor?: string;
};

export type SquareIconNode = Node<SquareIconNodeData>;

export default function SquareIconNode({
  id,
  data,
}: NodeProps<SquareIconNode>) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <NodeWrapper id={id}>
      <div
      style={{
        width: "75px",
        height: "75px",
        border: `1px dashed ${data.borderColor || "#3892FA"}`,
        borderRadius: "6px",
        backgroundColor: data.backgroundColor || "rgba(10, 149, 255, 0.05)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "12px",
        position: "relative",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ opacity: isHovered ? 1 : 0 }}
      />

      {data.icon && (
        <img
          src={data.icon}
          alt={data.label || "icon"}
          style={{
            width: "48px",
            height: "48px",
            opacity: 1,
          }}
        />
      )}

      {data.label && (
        <div
          style={{
            fontSize: "12px",
            fontWeight: 500,
            textAlign: "center",
            color: "#333",
            opacity: 1,
          }}
        >
          {data.label}
        </div>
      )}

      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ opacity: isHovered ? 1 : 0 }}
      />
      </div>
    </NodeWrapper>
  );
}
