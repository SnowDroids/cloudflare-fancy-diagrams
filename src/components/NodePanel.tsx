import { useState } from "react";
import { useReactFlow, type Node } from "@xyflow/react";

type NodeTemplate = {
  type: string;
  icon?: string;
  label: string;
  description?: string;
  defaultData: Record<string, unknown>;
};

const nodeTemplates: NodeTemplate[] = [
  // {
  //   type: "position-logger",
  //   label: "📍 Position Logger",
  //   description: "Displays node position coordinates",
  //   defaultData: { 
  //     label: "Position Logger",
  //     borderColor: "#b1b1b7"
  //   },
  // },
  {
    type: "backdrop-node",
    label: "🎨 Backdrop",
    description: "Resizable backdrop for grouping nodes",
    defaultData: { 
      label: "",
      width: 105,
      height: 105,
      theme: "light-gray"
    },
  },
  {
    type: "text-node",
    label: "📝 Text Node",
    description: "Single-line editable text",
    defaultData: { 
      text: "Text",
      fontSize: 16,
      borderColor: "#b1b1b7",
      showBorder: true
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/worker.svg",
    label: "Cloudflare Worker",
    description: "Cloudflare Worker Node",
    defaultData: { 
      icon: "/assets/icons/worker.svg",
      borderColor: "#3892FA"
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/globe.svg",
    label: "Cloudflare Durable Object",
    description: "Cloudflare Durable Object Node",
    defaultData: { 
      icon: "/assets/icons/globe.svg",
      borderColor: "#3892FA"
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/users.svg",
    label: "Users",
    description: "Just users",
    defaultData: { 
      icon: "/assets/icons/users.svg",
      borderColor: "#3892FA"
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/ai.svg",
    label: "Cloudflare Workers AI",
    description: "Cloudflare Workers AI Node",
    defaultData: { 
      icon: "/assets/icons/ai.svg",
      borderColor: "rgb(25, 227, 6)",
      backgroundColor: "rgba(25, 227, 6, 0.05)"
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/r2.svg",
    label: "Cloudflare R2",
    description: "Cloudflare R2 Bucket Node",
    defaultData: { 
      icon: "/assets/icons/r2.svg",
      borderColor: "rgb(238, 13, 219)",
      backgroundColor: "rgba(238, 13, 219, 0.05)"
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/d1.svg",
    label: "Cloudflare D1",
    description: "Cloudflare D1 DB Node",
    defaultData: { 
      icon: "/assets/icons/d1.svg",
      borderColor: "rgb(238, 13, 219)",
      backgroundColor: "rgba(238, 13, 219, 0.05)"
    },
  },
  {
    type: "square-icon",
    icon: "/assets/icons/queues.svg",
    label: "Cloudflare Queue",
    description: "Cloudflare Queues Node",
    defaultData: { 
      icon: "/assets/icons/queues.svg",
      borderColor: "rgb(238, 13, 219)",
      backgroundColor: "rgba(238, 13, 219, 0.05)"
    },
  },
];

export default function NodePanel() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { addNodes, getNodes, screenToFlowPosition } = useReactFlow();

  const handleNodeClick = (template: NodeTemplate) => {
    const nodes = getNodes();
    const newId = `${template.type}-${Date.now()}`;
    
    // Calculate position - center of viewport with slight offset for each new node
    const position = screenToFlowPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    // Add small random offset to avoid stacking
    position.x += Math.random() * 100 - 50;
    position.y += Math.random() * 100 - 50;

    const newNode: Node = {
      id: newId,
      type: template.type,
      position,
      data: { ...template.defaultData },
      // Set z-index for backdrop nodes to render behind other nodes
      ...(template.type === "backdrop-node" && { zIndex: -1 }),
    };

    addNodes(newNode);
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        height: "100%",
        width: isExpanded ? "280px" : "40px",
        backgroundColor: "#fff",
        borderRight: "1px solid #ddd",
        transition: "width 0.3s ease",
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
      }}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          position: "absolute",
          right: "-12px",
          top: "20px",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          border: "1px solid #ddd",
          backgroundColor: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          zIndex: 11,
        }}
        title={isExpanded ? "Collapse panel" : "Expand panel"}
      >
        {isExpanded ? "‹" : "›"}
      </button>

      {/* Panel Content */}
      {isExpanded && (
        <div
          style={{
            padding: "20px",
            overflowY: "auto",
            height: "100%",
          }}
        >
          <h3
            style={{
              margin: "0 0 16px 0",
              fontSize: "16px",
              fontWeight: 600,
              color: "#333",
            }}
          >
            Custom Nodes
          </h3>
          <div
            style={{
              margin: "0 0 16px 0",
              padding: "8px 12px",
              fontSize: "12px",
              color: "#3b82f6",
              backgroundColor: "#eff6ff",
              borderRadius: "4px",
              border: "1px solid #bfdbfe",
            }}
          >
            💡 Click to add to canvas
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {nodeTemplates.map((template) => (
              <div
                key={template.type}
                onClick={() => handleNodeClick(template)}
                style={{
                  padding: "12px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  cursor: "pointer",
                  backgroundColor: "#f9f9f9",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f0f0f0";
                  e.currentTarget.style.borderColor = "#3b82f6";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#f9f9f9";
                  e.currentTarget.style.borderColor = "#ddd";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  {template.icon && (
                    <img
                      src={template.icon}
                      alt={template.label || "icon"}
                      style={{
                        width: "24px",
                        height: "24px",
                        marginRight: "8px",
                      }}
                    />
                  )}

                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "14px",
                      color: "#333",
                      marginBottom: "4px",
                    }}
                  >
                    {template.label}
                  </div>
                </div>
                {template.description && (
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#666",
                    }}
                  >
                    {template.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
