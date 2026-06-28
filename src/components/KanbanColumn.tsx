import React, { useState } from 'react';
import type { JobApplication, Stage } from '../types';
import JobCard from './JobCard';

interface Props {
  stage: Stage;
  apps: JobApplication[];
  onEdit: (app: JobApplication) => void;
  onDelete: (id: string) => void;
  onDrop: (id: string, fromStage: Stage, toStage: Stage) => void;
  stageColor: string;
  count: number;
}

const KanbanColumn: React.FC<Props> = ({
  stage,
  apps,
  onEdit,
  onDelete,
  onDrop,
  stageColor,
  count,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragId, setDragId] = useState<string | null>(null);
  const [fromStage, setFromStage] = useState<Stage | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string, fs: Stage) => {
    setDragId(id);
    setFromStage(fs);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.setData('application/x-from-stage', fs);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const id = e.dataTransfer.getData('text/plain');
    const fs = e.dataTransfer.getData('application/x-from-stage') as Stage;
    if (id && fs && fs !== stage) {
      onDrop(id, fs, stage);
    }
    setDragId(null);
    setFromStage(null);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 240,
        minWidth: 240,
        background: isDragOver ? '#eff6ff' : '#f8fafc',
        border: `1px solid ${isDragOver ? '#93c5fd' : '#e2e8f0'}`,
        borderRadius: 10,
        overflow: 'hidden',
        transition: 'background 0.15s, border-color 0.15s',
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column header */}
      <div
        style={{
          padding: '10px 12px',
          background: '#fff',
          borderBottom: `2px solid ${stageColor}`,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: stageColor,
            flexShrink: 0,
          }}
        />
        <span style={{ fontWeight: 700, fontSize: 14, color: '#1e293b', flex: 1 }}>{stage}</span>
        <span
          style={{
            background: '#f1f5f9',
            border: '1px solid #e2e8f0',
            borderRadius: 10,
            padding: '1px 7px',
            fontSize: 12,
            fontWeight: 600,
            color: '#64748b',
          }}
        >
          {count}
        </span>
      </div>

      {/* Cards */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '10px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          minHeight: 80,
        }}
      >
        {apps.map(app => (
          <JobCard
            key={app.id}
            app={app}
            onEdit={onEdit}
            onDelete={onDelete}
            onDragStart={handleDragStart}
          />
        ))}
        {apps.length === 0 && !isDragOver && (
          <div
            style={{
              textAlign: 'center',
              color: '#cbd5e1',
              fontSize: 12,
              padding: '24px 0',
              pointerEvents: 'none',
            }}
          >
            暂无申请
            <br />
            拖拽卡片到此处
          </div>
        )}
        {isDragOver && apps.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              color: '#93c5fd',
              fontSize: 12,
              padding: '24px 0',
              pointerEvents: 'none',
            }}
          >
            放到此阶段
          </div>
        )}
      </div>
      {/* suppress unused var warning */}
      {dragId && fromStage && null}
    </div>
  );
};

export default KanbanColumn;
