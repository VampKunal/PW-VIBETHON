"use client";

import { memo, useMemo } from "react";
import { ReactFlow, Background, Controls, Handle, Position } from "@xyflow/react";
import { motion } from "framer-motion";

const stateClass = {
  locked: "border-zinc-800 bg-zinc-950/90 text-zinc-500 opacity-60",
  available: "border-red-500/40 bg-red-950/10 text-zinc-200 hover:border-red-500/70",
  in_progress: "border-red-500 bg-zinc-900 text-white shadow-[0_0_15px_rgba(239,68,68,0.15)]",
  mastered: "border-zinc-700 bg-red-600 text-white font-semibold"
};

const SkillNode = memo(function SkillNode({ data }) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      onClick={data.onSelect}
      className={`min-w-44 rounded-xl border px-4 py-3 text-left transition-all ${stateClass[data.state]}`}
    >
      <Handle type="target" position={Position.Left} className="!bg-red-500 border-none !w-2.5 !h-2.5" />
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-60">{data.zone}</p>
      <p className="mt-1 text-sm font-semibold">{data.title}</p>
      <p className="mt-1.5 text-[10px] opacity-75">{data.xp} XP</p>
      <Handle type="source" position={Position.Right} className="!bg-red-500 border-none !w-2.5 !h-2.5" />
    </motion.button>
  );
});

const nodeTypes = { skill: SkillNode };

export function SkillTree({ skills, dependencies, selectedSkillId, onSelectSkill }) {
  const nodes = useMemo(
    () =>
      skills.map((skill) => ({
        id: skill.id,
        type: "skill",
        position: { x: skill.x, y: skill.y },
        data: {
          ...skill,
          state: skill.id === selectedSkillId && skill.state !== "mastered" ? "in_progress" : skill.state,
          onSelect: () => onSelectSkill(skill.id)
        }
      })),
    [skills, selectedSkillId, onSelectSkill]
  );

  const edges = useMemo(
    () =>
      dependencies.map((edge) => ({
        id: `${edge.from}-${edge.to}`,
        source: edge.from,
        target: edge.to,
        animated: true,
        style: { stroke: "#EF4444", strokeWidth: 2 }
      })),
    [dependencies]
  );

  return (
    <div id="tree" className="h-full min-h-[600px] flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-zinc-900 px-5 py-4 bg-zinc-950/40">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-red-500 font-bold">Skill Tree</p>
          <h2 className="mt-1 text-lg font-bold text-zinc-100">Choose Next Gate</h2>
        </div>
        <p className="hidden max-w-sm text-right text-xs text-zinc-500 md:block font-mono">
          Locked gates open when prerequisites are Mastered.
        </p>
      </div>
      <div className="flex-1 min-h-[500px]">
        <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView minZoom={0.5}>
          <Background color="#27272A" gap={26} className="opacity-30" />
          <Controls className="!bg-zinc-900 !border-zinc-800 !text-white" />
        </ReactFlow>
      </div>
    </div>
  );
}
