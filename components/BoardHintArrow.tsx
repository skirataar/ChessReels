"use client";

import React from "react";

interface BoardHintArrowProps {
  from: string;
  to: string;
  boardOrientation: "white" | "black";
  color: string;
}

export function BoardHintArrow({
  from,
  to,
  boardOrientation,
  color,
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
    x: fromPt.x + ux * 2.4,
    y: fromPt.y + uy * 2.4,
  };
  const shaftEnd = {
    x: toPt.x - ux * 4.3,
    y: toPt.y - uy * 4.3,
  };

  const angle = Math.atan2(dy, dx);
  const headLength = 5.4;
  const headHalfWidth = 3.2;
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
    <svg
      aria-hidden="true"
      data-testid="hint-arrow"
      data-from={from}
      data-to={to}
      className="pointer-events-none absolute inset-0 z-10 w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {/* Crisp dark outer stroke for contrast across light & dark squares */}
      <g opacity="0.72">
        <line
          x1={start.x}
          y1={start.y}
          x2={shaftEnd.x}
          y2={shaftEnd.y}
          stroke="#0a0908"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <polygon
          points={arrowheadPoints}
          fill="#0a0908"
          stroke="#0a0908"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </g>

      {/* High-contrast dynamic theme arrow */}
      <g opacity="0.92">
        <line
          x1={start.x}
          y1={start.y}
          x2={shaftEnd.x}
          y2={shaftEnd.y}
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <polygon points={arrowheadPoints} fill={color} />
      </g>
    </svg>
  );
}
