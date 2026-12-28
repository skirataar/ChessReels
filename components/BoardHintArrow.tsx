"use client";

import React from "react";
import { motion } from "framer-motion";

interface BoardHintArrowProps {
  from: string;
  to: string;
  boardOrientation: "white" | "black";
  color: string;
  zIndexClass?: string;
}

export function BoardHintArrow({
  from,
  to,
  boardOrientation,
  color,
  zIndexClass = "z-10",
}: BoardHintArrowProps) {
  const squareCenter = (square: string) => {
    const file = square.charCodeAt(0) - 97;
    const rank = Number(square[1]);
    return boardOrientation === "white"
      ? { x: file * 12.5 + 6.25, y: (8 - rank) * 12.5 + 6.25 }
      : { x: (7 - file) * 12.5 + 6.25, y: (rank - 1) * 12.5 + 6.25 };
  };

  const fromPt = squareCenter(from);
  const toPt = squareCenter(to);
  const dx = toPt.x - fromPt.x;
  const dy = toPt.y - fromPt.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 0.01) return null;

  const ux = dx / distance;
  const uy = dy / distance;

  const start = {
    x: fromPt.x + ux * 2.3,
    y: fromPt.y + uy * 2.3,
  };
  const shaftEnd = {
    x: toPt.x - ux * 3.4,
    y: toPt.y - uy * 3.4,
  };

  const angle = Math.atan2(dy, dx);
  const headLength = 4.1;
  const headHalfWidth = 2.1;
  const baseX = toPt.x - Math.cos(angle) * headLength;
  const baseY = toPt.y - Math.sin(angle) * headLength;
  const perpX = -Math.sin(angle);
  const perpY = Math.cos(angle);

  const arrowheadPoints = [
    `${toPt.x},${toPt.y}`,
    `${baseX + perpX * headHalfWidth},${baseY + perpY * headHalfWidth}`,
    `${baseX - perpX * headHalfWidth},${baseY - perpY * headHalfWidth}`,
  ].join(" ");

  return (
    <motion.svg
      key={`${from}-${to}-${boardOrientation}`}
      aria-hidden="true"
      data-testid="hint-arrow"
      data-from={from}
      data-to={to}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.75 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none absolute inset-0 ${zIndexClass} w-full h-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <motion.line
        x1={start.x}
        y1={start.y}
        x2={shaftEnd.x}
        y2={shaftEnd.y}
        stroke={color}
        strokeWidth="1.55"
        strokeLinecap="round"
        initial={{ pathLength: 0.2 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.polygon
        points={arrowheadPoints}
        fill={color}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.16, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}
