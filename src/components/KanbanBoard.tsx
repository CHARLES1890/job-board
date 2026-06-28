import React from 'react';
import type { JobApplication, Stage } from '../types';
import { STAGES } from '../types';
import KanbanColumn from './KanbanColumn';

const STAGE_COLORS: Record<Stage, string> = {
  已投递: '#94a3b8',
  笔试中: '#f59e0b',
  面试中: '#3b82f6',
  已拿Offer: '#22c55e',
  已拒绝: '#ef4444',
};

interface Props {
  getByStage: (stage: Stage) => JobApplication[];
  stageCounts: Record<Stage, number>;
  onEdit: (app: JobApplication) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, stage: Stage) => void;
}

const KanbanBoard: React.FC<Props> = ({ getByStage, stageCounts, onEdit, onDelete, onMove }) => {
  const handleDrop = (id: string, _fromStage: Stage, toStage: Stage) => {
    onMove(id, toStage);
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        padding: '16px 20px',
        overflowX: 'auto',
        flex: 1,
        alignItems: 'flex-start',
      }}
    >
      {STAGES.map(stage => (
        <KanbanColumn
          key={stage}
          stage={stage}
          apps={getByStage(stage)}
          onEdit={onEdit}
          onDelete={onDelete}
          onDrop={handleDrop}
          stageColor={STAGE_COLORS[stage]}
          count={stageCounts[stage] ?? 0}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;
