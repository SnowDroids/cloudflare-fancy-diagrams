/**
 * Custom dashed edge with the following features:
 * - Dashed line style (strokeDasharray: "5,5")
 * - Customizable color via data.color (default: "#b1b1b7")
 * - Customizable opacity via data.opacity (default: 1)
 * - Delete button (×) appears on hover
 * - Optional animation via animated prop
 * 
 * Usage:
 * {
 *   id: "e->b",
 *   source: "e",
 *   target: "b",
 *   type: "dashed-edge",
 *   animated: true,
 *   data: { color: "#3b82f6", opacity: 0.8 }
 * }
 */
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  useReactFlow,
  type EdgeProps,
  type Edge,
} from "@xyflow/react";
import { useState } from "react";

type DashedEdgeData = {
  color?: string;
  opacity?: number;
};

export type DashedEdge = Edge<DashedEdgeData>;

export default function DashedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
  animated = false,
}: EdgeProps<DashedEdge>) {
  const { setEdges } = useReactFlow();
  const [isHovered, setIsHovered] = useState(false);
  
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const onEdgeClick = () => {
    setEdges((edges) => edges.filter((edge) => edge.id !== id));
  };

  // Merge custom styles with data properties
  const edgeStyle = {
    ...style,
    strokeDasharray: "5,5",
    stroke: data?.color || style.stroke || "#b1b1b7",
    opacity: data?.opacity ?? style.opacity ?? 1,
  };

  const buttonStyle: React.CSSProperties = {
    width: 20,
    height: 20,
    background: "#ff6b6b",
    border: "1px solid #fff",
    cursor: "pointer",
    borderRadius: "50%",
    fontSize: "12px",
    lineHeight: 1,
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: isHovered ? 1 : 0,
    transition: "opacity 0.2s",
    pointerEvents: isHovered ? "all" : "none",
  };

  return (
    <>
      <BaseEdge 
        path={edgePath} 
        markerEnd={markerEnd} 
        style={edgeStyle}
        className={animated ? "animated" : undefined}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: "all",
          }}
          className="nodrag nopan"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button style={buttonStyle} onClick={onEdgeClick}>
            ×
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
