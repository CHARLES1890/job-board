import React from 'react';
import type { JobApplication, Stage } from '../types';

interface Props {
  app: JobApplication;
  onEdit: (app: JobApplication) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, id: string, fromStage: Stage) => void;
}

const PRIORITY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  高: { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' },
  中: { bg: '#fffbeb', text: '#d97706', border: '#fde68a' },
  低: { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
};

function isUrgent(deadline: string): boolean {
  const today = new Date();
  const dl = new Date(deadline);
  const diff = (dl.getTime() - today.getTime()) / 86400000;
  return diff >= 0 && diff <= 7;
}

function isOverdue(deadline: string): boolean {
  return new Date(deadline) < new Date(new Date().toISOString().slice(0, 10));
}

function formatDate(s: string): string {
  if (!s) return '';
  const [_y, m, d] = s.split('-');
  return `${m}/${d}`;
}

const JobCard: React.FC<Props> = ({ app, onEdit, onDelete, onDragStart }) => {
  const urgent = isUrgent(app.deadline);
  const overdue = isOverdue(app.deadline);
  const pc = PRIORITY_COLORS[app.priority] ?? PRIORITY_COLORS['中'];

  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, app.id, app.stage)}
      style={{
        background: '#fff',
        border: `1px solid ${urgent ? '#fde68a' : '#e2e8f0'}`,
        borderLeft: `3px solid ${urgent ? '#f59e0b' : '#e2e8f0'}`,
        borderRadius: 8,
        padding: '10px 12px',
        cursor: 'grab',
        userSelect: 'none',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        transition: 'box-shadow 0.15s',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
      }}
    >
      {/* Company + Role */}
      <div style={{ marginBottom: 6 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#1e293b', lineHeight: 1.3 }}>
          {app.company}
        </div>
        <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
          {app.role}
          {app.direction && (
            <span
              style={{
                marginLeft: 6,
                background: '#f1f5f9',
                borderRadius: 3,
                padding: '1px 5px',
                fontSize: 11,
                color: '#94a3b8',
              }}
            >
              {app.direction}
            </span>
          )}
        </div>
      </div>

      {/* Dates + priority */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
        <span
          style={{
            background: pc.bg,
            border: `1px solid ${pc.border}`,
            color: pc.text,
            borderRadius: 4,
            padding: '1px 6px',
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {app.priority}
        </span>
        <span style={{ fontSize: 11, color: '#94a3b8' }}>投递 {formatDate(app.appliedDate)}</span>
        {app.deadline && (
          <span
            style={{
              fontSize: 11,
              color: overdue ? '#ef4444' : urgent ? '#f59e0b' : '#94a3b8',
              fontWeight: urgent || overdue ? 600 : 400,
            }}
          >
            截止 {formatDate(app.deadline)}
            {urgent && !overdue && ' ⚡'}
            {overdue && ' ⚠'}
          </span>
        )}
      </div>

      {/* Next action */}
      {app.nextAction && (
        <div
          style={{
            fontSize: 12,
            color: '#475569',
            background: '#f8fafc',
            borderRadius: 4,
            padding: '4px 6px',
            marginBottom: 6,
            lineHeight: 1.4,
          }}
        >
          <span style={{ color: '#94a3b8', fontSize: 11 }}>下一步: </span>
          {app.nextAction}
        </div>
      )}

      {/* Notes */}
      {app.notes && (
        <div
          style={{
            fontSize: 11,
            color: '#94a3b8',
            lineHeight: 1.4,
            marginBottom: 6,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {app.notes}
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
        <button
          onClick={e => {
            e.stopPropagation();
            onEdit(app);
          }}
          style={{
            border: '1px solid #e2e8f0',
            background: '#fff',
            borderRadius: 4,
            padding: '2px 8px',
            fontSize: 11,
            color: '#475569',
            cursor: 'pointer',
          }}
        >
          编辑
        </button>
        <button
          onClick={e => {
            e.stopPropagation();
            if (confirm(`确认删除「${app.company} - ${app.role}」？`)) {
              onDelete(app.id);
            }
          }}
          style={{
            border: '1px solid #fecaca',
            background: '#fff',
            borderRadius: 4,
            padding: '2px 8px',
            fontSize: 11,
            color: '#ef4444',
            cursor: 'pointer',
          }}
        >
          删除
        </button>
      </div>
    </div>
  );
};

export default JobCard;
