"use client";

const GRID_SIZE = 120;
const INPUT_X = 80;
const START_Y = 20;

export default function LevelIndicators() {
  // User input node is 23rem (368px) wide, other nodes are 48px wide
  const USER_INPUT_WIDTH = 368; // 23rem
  const REGULAR_NODE_WIDTH = 48;

  const levels = [
    {
      num: 0,
      label: "User Input",
      x: INPUT_X + GRID_SIZE * 0.5 + USER_INPUT_WIDTH / 2, // Center of user input
    },
    {
      num: 1,
      label: "AI Processing",
      x: INPUT_X + GRID_SIZE * 4.5 + REGULAR_NODE_WIDTH / 2, // Center of processor nodes
    },
    {
      num: 2,
      label: "Search Results",
      x: INPUT_X + GRID_SIZE * 7.0 + REGULAR_NODE_WIDTH / 2, // Center of tool nodes
    },
  ];

  return (
    <>
      {levels.map((level, idx) => (
        <div key={level.num}>
          {/* Label at top */}
          <div
            className="absolute flex items-center gap-2 pointer-events-none z-20"
            style={{
              left: `${level.x - 50}px`,
              top: `${START_Y + 10}px`,
            }}
          >
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-zinc-800 border border-zinc-600">
              <span className="text-[11px] font-bold text-zinc-300">
                {level.num}
              </span>
            </div>
            <span className="text-[11px] font-medium text-zinc-400 whitespace-nowrap">
              {level.label}
            </span>
          </div>

          {/* Vertical line */}
          <div
            className="absolute pointer-events-none z-0"
            style={{
              left: `${level.x}px`,
              top: `${START_Y + 40}px`,
              width: "1px",
              height: "380px",
              background:
                "repeating-linear-gradient(to bottom, transparent, transparent 5px, rgba(113, 113, 122, 0.15) 5px, rgba(113, 113, 122, 0.15) 10px)",
            }}
          />
        </div>
      ))}
    </>
  );
}
