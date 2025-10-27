import { useState } from "react";
import type { Node, NodeProps } from "@xyflow/react";
import { NodeResizer } from "@xyflow/react";
import { useReactFlow } from "@xyflow/react";

type ThemePreset = {
  name: string;
  backgroundColor: string;
  borderColor: string;
  opacity: number;
};

const THEME_PRESETS: Record<string, ThemePreset> = {
  "light-gray": {
    name: "Light Gray",
    backgroundColor: "#f5f5f5",
    borderColor: "#9ca3af",
    opacity: 1,
  },
  blue: {
    name: "Blue",
    backgroundColor: "rgba(10, 149, 255, 0.05)",
    borderColor: "rgb(10, 149, 255)",
    opacity: 1,
  },
  green: {
    name: "Green",
    backgroundColor: "rgba(25, 227, 6, 0.05)",
    borderColor: "rgb(25, 227, 6)",
    opacity: 1,
  },
  magenta: {
    name: "Magenta",
    backgroundColor: "rgba(238, 13, 219, 0.05)",
    borderColor: "rgb(238, 13, 219)",
    opacity: 1,
  },
  orange: {
    name: "Orange",
    backgroundColor: "rgba(255, 194, 82, 0.3)",
    borderColor: "rgba(255, 145, 0, 1)",
    opacity: 1,
  },
};

export type BackdropNodeData = {
  label?: string;
  theme?: string;
  backgroundColor?: string;
  borderColor?: string;
  opacity?: number;
  width?: number;
  height?: number;
};

export type BackdropNode = Node<BackdropNodeData>;

export default function BackdropNode({
  id,
  data,
  selected,
}: NodeProps<BackdropNode>) {
  const [isEditing, setIsEditing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { updateNodeData, deleteElements } = useReactFlow();

  // Get current theme or default to light-gray
  const currentTheme = data.theme || "light-gray";
  const theme = THEME_PRESETS[currentTheme];

  const [formData, setFormData] = useState({
    width: data.width || 105,
    height: data.height || 105,
    theme: currentTheme,
    label: data.label || "",
  });

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSave = () => {
    const selectedTheme = THEME_PRESETS[formData.theme];
    updateNodeData(id, {
      ...data,
      width: formData.width,
      height: formData.height,
      theme: formData.theme,
      label: formData.label,
      backgroundColor: selectedTheme.backgroundColor,
      borderColor: selectedTheme.borderColor,
      opacity: selectedTheme.opacity,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      width: data.width || 105,
      height: data.height || 105,
      theme: currentTheme,
      label: data.label || "",
    });
    setIsEditing(false);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  const cornerSize = 11;
  const cornerRadius = 2;

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={100}
        minHeight={100}
        handleStyle={{
          width: "8px",
          height: "8px",
          borderRadius: "2px",
        }}
      />

      <div
        onDoubleClick={handleDoubleClick}
        style={{
          width: `${data.width || 300}px`,
          height: `${data.height || 200}px`,
          backgroundColor: theme.backgroundColor,
          border: `1px solid ${theme.borderColor}`,
          
          opacity: theme.opacity,
          position: "relative",
          cursor: "pointer",
        }}
      >
        {/* Corner indicators */}
        {/* Top-left */}
        <div
          style={{
            position: "absolute",
            top: `-${cornerSize / 2}px`,
            left: `-${cornerSize / 2}px`,
            width: `${cornerSize}px`,
            height: `${cornerSize}px`,
            backgroundColor: "white",
            border: `1px solid ${theme.borderColor}`,
            borderRadius: `${cornerRadius}px`,
            pointerEvents: "none",
          }}
        />
        {/* Top-right */}
        <div
          style={{
            position: "absolute",
            top: `-${cornerSize / 2}px`,
            right: `-${cornerSize / 2}px`,
            width: `${cornerSize}px`,
            height: `${cornerSize}px`,
            backgroundColor: "white",
            border: `1px solid ${theme.borderColor}`,
            borderRadius: `${cornerRadius}px`,
            pointerEvents: "none",
          }}
        />
        {/* Bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: `-${cornerSize / 2}px`,
            left: `-${cornerSize / 2}px`,
            width: `${cornerSize}px`,
            height: `${cornerSize}px`,
            backgroundColor: "white",
            border: `1px solid ${theme.borderColor}`,
            borderRadius: `${cornerRadius}px`,
            pointerEvents: "none",
          }}
        />
        {/* Bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: `-${cornerSize / 2}px`,
            right: `-${cornerSize / 2}px`,
            width: `${cornerSize}px`,
            height: `${cornerSize}px`,
            backgroundColor: "white",
            border: `1px solid ${theme.borderColor}`,
            borderRadius: `${cornerRadius}px`,
            pointerEvents: "none",
          }}
        />

      </div>

      {/* Label - centered above the node */}
      {data.label && (
        <div
          style={{
            position: "absolute",
            top: "-35px",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "20px",
            fontWeight: 480,
            color: theme.borderColor,
            opacity: 1,
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {data.label}
        </div>
      )}

      {/* Delete button on hover */}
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

      {/* Edit Modal */}
      {isEditing && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10000,
          }}
          onClick={handleCancel}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "8px",
              padding: "24px",
              minWidth: "400px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                margin: "0 0 20px 0",
                fontSize: "18px",
                fontWeight: 600,
                color: "#333",
              }}
            >
              Edit Backdrop Node
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Theme */}
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Theme
                </label>
                <select
                  value={formData.theme}
                  onChange={(e) =>
                    setFormData({ ...formData, theme: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "14px",
                    backgroundColor: "white",
                    cursor: "pointer",
                  }}
                >
                  {Object.entries(THEME_PRESETS).map(([key, preset]) => (
                    <option key={key} value={key}>
                      {preset.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Label */}
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Label (optional)
                </label>
                <input
                  type="text"
                  value={formData.label}
                  onChange={(e) =>
                    setFormData({ ...formData, label: e.target.value })
                  }
                  placeholder="Enter label..."
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "14px",
                  }}
                />
              </div>

              {/* Width */}
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Width (px)
                </label>
                <input
                  type="number"
                  value={formData.width}
                  onChange={(e) =>
                    setFormData({ ...formData, width: Number(e.target.value) })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "14px",
                  }}
                />
              </div>

              {/* Height */}
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#555",
                  }}
                >
                  Height (px)
                </label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) =>
                    setFormData({ ...formData, height: Number(e.target.value) })
                  }
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    fontSize: "14px",
                  }}
                />
              </div>
            </div>

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "24px",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={handleCancel}
                style={{
                  padding: "8px 16px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  backgroundColor: "white",
                  color: "#333",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                style={{
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "4px",
                  backgroundColor: "#3892FA",
                  color: "white",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
