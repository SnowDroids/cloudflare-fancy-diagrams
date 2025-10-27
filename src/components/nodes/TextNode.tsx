import { useState, useRef, useEffect } from "react";
import type { Node, NodeProps } from "@xyflow/react";
import { Handle, Position, useReactFlow } from "@xyflow/react";
import NodeWrapper from "./NodeWrapper";

export type TextNodeData = {
  text?: string;
  fontSize?: number;
  borderColor?: string;
  showBorder?: boolean;
};

export type TextNode = Node<TextNodeData>;

export default function TextNode({
  id,
  data,
}: NodeProps<TextNode>) {
  const [isEditing, setIsEditing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [text, setText] = useState(data.text || "Text");
  const [fontSize, setFontSize] = useState(data.fontSize || 16);
  const [showBorder, setShowBorder] = useState(data.showBorder ?? true);
  const inputRef = useRef<HTMLInputElement>(null);
  const { updateNodeData } = useReactFlow();

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    updateNodeData(id, { text, fontSize, showBorder });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setText(data.text || "Text");
    setFontSize(data.fontSize || 16);
    setShowBorder(data.showBorder ?? true);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const borderColor = data.borderColor || "#b1b1b7";

  if (isEditing) {
    return (
      <NodeWrapper id={id}>
        <div
          style={{
            padding: "12px",
            border: showBorder ? `2px solid ${borderColor}` : "2px solid transparent",
            borderRadius: "6px",
            backgroundColor: "#fff",
            minWidth: "150px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <Handle type="target" position={Position.Left} style={{ opacity: isHovered ? 1 : 0 }} />
          
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="nodrag"
            style={{
              width: "100%",
              padding: "4px 8px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              fontSize: "14px",
              outline: "none",
            }}
            placeholder="Enter text..."
          />
          
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <label
              style={{
                fontSize: "12px",
                color: "#666",
                whiteSpace: "nowrap",
              }}
            >
              Font size:
            </label>
            <input
              type="number"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              onKeyDown={handleKeyDown}
              className="nodrag"
              min="8"
              max="72"
              style={{
                width: "60px",
                padding: "4px 8px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "12px",
                outline: "none",
              }}
            />
            <span style={{ fontSize: "12px", color: "#666" }}>px</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <input
              type="checkbox"
              checked={showBorder}
              onChange={(e) => setShowBorder(e.target.checked)}
              className="nodrag"
              style={{
                cursor: "pointer",
              }}
            />
            <label
              style={{
                fontSize: "12px",
                color: "#666",
                cursor: "pointer",
              }}
              onClick={() => setShowBorder(!showBorder)}
            >
              Show border
            </label>
          </div>

          <Handle type="source" position={Position.Right} style={{ opacity: isHovered ? 1 : 0 }} />
        </div>
      </NodeWrapper>
    );
  }

  return (
    <NodeWrapper id={id}>
      <div
        onDoubleClick={handleDoubleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          padding: "12px 16px",
          border: showBorder ? `1px solid ${borderColor}` : "1px solid transparent",
          borderRadius: "6px",
          backgroundColor: "#fff",
          minWidth: "80px",
          cursor: "grab",
          fontSize: `${fontSize}px`,
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        <Handle type="target" position={Position.Left} style={{ opacity: isHovered ? 1 : 0 }} />
        {text}
        <Handle type="source" position={Position.Right} style={{ opacity: isHovered ? 1 : 0 }} />
      </div>
    </NodeWrapper>
  );
}
