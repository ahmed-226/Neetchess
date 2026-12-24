"use client";

import { Chessboard } from "react-chessboard";

/** Static, non-interactive diagram used in lessons and MCQ problems. */
export default function BoardDiagram({
  fen,
  orientation = "white",
  maxWidth = 340,
}: {
  fen: string;
  orientation?: "white" | "black";
  maxWidth?: number;
}) {
  return (
    <div style={{ width: "100%", maxWidth }} className="mx-auto">
      <Chessboard
        options={{
          position: fen,
          boardOrientation: orientation,
          allowDragging: false,
          allowDrawingArrows: false,
          showNotation: true,
          lightSquareStyle: { backgroundColor: "#eaeed2" },
          darkSquareStyle: { backgroundColor: "#769656" },
          boardStyle: { width: "100%" },
        }}
      />
    </div>
  );
}
