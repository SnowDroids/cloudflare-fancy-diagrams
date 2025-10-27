import type { BuiltInNode, Node, NodeTypes } from "@xyflow/react";
import { Position } from "@xyflow/react";
import PositionLoggerNode, {
  type PositionLoggerNode as PositionLoggerNodeType,
} from "./PositionLoggerNode";
import SquareIconNode, {
  type SquareIconNode as SquareIconNodeType,
} from "./SquareIconNode";
import TextNode, {
  type TextNode as TextNodeType,
} from "./TextNode";
import BackdropNode, {
  type BackdropNode as BackdropNodeType,
} from "./BackdropNode";

// Append the types of you custom edges to the BuiltInNode type
export type CustomNodeType = BuiltInNode | PositionLoggerNodeType | SquareIconNodeType | TextNodeType | BackdropNodeType;

export const initialNodes = [
//   {
//     id: "b",
//     type: "position-logger",
//     position: { x: -100, y: 100 },
//     data: { label: "drag me!" },
//   },
//   {
//     id: "e",
//     type: "square-icon",
//     position: { x: 250, y: 50 },
//     data: {
//       icon: "/assets/icons/worker.svg"
//     },
//   },
] satisfies Node[];

export const nodeTypes = {
  "position-logger": PositionLoggerNode,
  "square-icon": SquareIconNode,
  "text-node": TextNode,
  "backdrop-node": BackdropNode,
  // Add any of your custom nodes here!
} satisfies NodeTypes;
