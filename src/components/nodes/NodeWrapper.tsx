import { useState } from "react";
import { useReactFlow } from "@xyflow/react";

type NodeWrapperProps = {
  id: string;
  children: React.ReactNode;
};

export default function NodeWrapper({ id, children }: NodeWrapperProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { deleteElements } = useReactFlow();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {isHovered && (
        <button
          onClick={handleDelete}
          style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            border: "1px solid #fff",
            backgroundColor: "#ff6b6b",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            fontWeight: "bold",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            zIndex: 1000,
            padding: 0,
            lineHeight: 1,
          }}
          title="Delete node"
        >
          ×
        </button>
      )}
    </div>
  );
}
