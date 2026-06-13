"use client";

import { memo, useMemo } from "react";
import { ReactFlow, Background, Controls, Handle, Position } from "@xyflow/react";
import { motion } from "framer-motion";

const stateClass = {
  locked: "border-alloy bg-canvas text-steel opacity-60",
  available: "border-amber bg-amber/10 text-mist",
  in_progress: "border-amber bg-graphite text-mist shadow-amber",
  mastered: "border-mist bg-amber text-canvas"
};

const SkillNode = memo(function SkillNode({ data }) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      onClick={data.onSelect}
      className={`min-w-44 rounded-lg border px-4 py-3 text-left ${stateClass[data.state]}`}
    >
      <Handle type="target" position={Position.Left} className="!bg-amber" />
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">{data.zone}</p>
      <p className="mt-1 text-sm font-semibold">{data.title}</p>
      <p className="mt-2 text-xs opacity-75">{data.xp} XP</p>
      <Handle type="source" position={Position.Right} className="!bg-amber" />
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
        style: { stroke: "#D99A2B", strokeWidth: 2 }
      })),
    [dependencies]
  );

  return (
    <div id="tree" className="h-full min-h-[680px]">
      <div className="flex items-center justify-between border-b border-alloy/70 px-5 py-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber">Skill Tree</p>
          <h2 className="mt-1 text-xl font-semibold">Choose next gate</h2>
        </div>
        <p className="hidden max-w-sm text-right text-sm text-steel md:block">
          Locked nodes open when prerequisites become mastered.
        </p>
      </div>
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView minZoom={0.5}>
        <Background color="#3F3F46" gap={26} />
        <Controls />
      </ReactFlow>
    </div>
  );
}
