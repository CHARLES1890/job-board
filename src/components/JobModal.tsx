import React, { useState, useEffect } from 'react';
import type { JobApplication, Priority, Stage } from '../types';
import { STAGES } from '../types';

interface Props {
  open: boolean;
  initial?: JobApplication | null;
  onClose: () => void;
  onSave: (data: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const today = new Date().toISOString().slice(0, 10);

const EMPTY: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'> = {
  company: '',
  role: '',
  direction: '',
  appliedDate: today,
  deadline: '',
  priority: '中',
  notes: '',
  nextAction: '',
  stage: '已投递',
};

const INPUT_STYLE: React.CSSProperties = {
  width: '100%',
  border: '1px solid #e2e8f0',
  borderRadius: 6,
  padding: '7px 10px',
  fontSize: 13,
  color: '#1e293b',
  background: '#f8fafc',
  boxSizing: 'border-box',
  outline: 'none',
};

const LABEL_STYLE: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 600,
  color: '#64748b',
  display: 'block',
  marginBottom: 4,
};

const Field: React.FC<{
  label: string;
  required?: boolean;
  children: React.ReactNode;
}> = ({ label, required, children }) => (
  <div>
    <label style={LABEL_STYLE}>
      {label}
      {required && <span style={{ color: '#ef4444', marginLeft: 2 }}>*</span>}
    </label>
    {children}
  </div>
);

const JobModal: React.FC<Props> = ({ open, initial, onClose, onSave }) => {
  const [form, setForm] = useState<Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setForm(initial ? {
        company: initial.company,
        role: initial.role,
        direction: initial.direction,
        appliedDate: initial.appliedDate,
        deadline: initial.deadline,
        priority: initial.priority,
        notes: initial.notes,
        nextAction: initial.nextAction,
        stage: initial.stage,
      } : { ...EMPTY });
      setErrors({});
    }
  }, [open, initial]);

  if (!open) return null;

  const set = <K extends keyof typeof form>(k: K, v: typeof form[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.company.trim()) e.company = '必填';
    if (!form.role.trim()) e.role = '必填';
    if (!form.appliedDate) e.appliedDate = '必填';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: 12,
          width: '100%',
          maxWidth: 480,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 15, color: '#1e293b' }}>
            {initial ? '编辑申请' : '新增申请'}
          </span>
          <button
            onClick={onClose}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: 18,
              color: '#94a3b8',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Row: Company + Role */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="公司名称" required>
              <input
                style={{ ...INPUT_STYLE, borderColor: errors.company ? '#fca5a5' : '#e2e8f0' }}
                value={form.company}
                onChange={e => set('company', e.target.value)}
                placeholder="如：星辰科技"
              />
              {errors.company && <span style={{ fontSize: 11, color: '#ef4444' }}>{errors.company}</span>}
            </Field>
            <Field label="岗位名称" required>
              <input
                style={{ ...INPUT_STYLE, borderColor: errors.role ? '#fca5a5' : '#e2e8f0' }}
                value={form.role}
                onChange={e => set('role', e.target.value)}
                placeholder="如：前端实习生"
              />
              {errors.role && <span style={{ fontSize: 11, color: '#ef4444' }}>{errors.role}</span>}
            </Field>
          </div>

          {/* Row: Direction + Stage */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="岗位方向">
              <input
                style={INPUT_STYLE}
                value={form.direction}
                onChange={e => set('direction', e.target.value)}
                placeholder="如：前端、后端、AI"
              />
            </Field>
            <Field label="当前阶段">
              <select
                style={INPUT_STYLE}
                value={form.stage}
                onChange={e => set('stage', e.target.value as Stage)}
              >
                {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
          </div>

          {/* Row: Applied + Deadline */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="投递日期" required>
              <input
                type="date"
                style={{ ...INPUT_STYLE, borderColor: errors.appliedDate ? '#fca5a5' : '#e2e8f0' }}
                value={form.appliedDate}
                onChange={e => set('appliedDate', e.target.value)}
              />
            </Field>
            <Field label="截止日期">
              <input
                type="date"
                style={INPUT_STYLE}
                value={form.deadline}
                onChange={e => set('deadline', e.target.value)}
              />
            </Field>
          </div>

          {/* Priority */}
          <Field label="优先级">
            <div style={{ display: 'flex', gap: 8 }}>
              {(['高', '中', '低'] as Priority[]).map(p => (
                <label
                  key={p}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    padding: '6px 0',
                    border: `1px solid ${form.priority === p ? '#3b82f6' : '#e2e8f0'}`,
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: form.priority === p ? 700 : 400,
                    color: form.priority === p ? '#3b82f6' : '#64748b',
                    background: form.priority === p ? '#eff6ff' : '#f8fafc',
                    userSelect: 'none',
                  }}
                >
                  <input
                    type="radio"
                    name="priority"
                    value={p}
                    checked={form.priority === p}
                    onChange={() => set('priority', p)}
                    style={{ display: 'none' }}
                  />
                  {p}
                </label>
              ))}
            </div>
          </Field>

          {/* Next action */}
          <Field label="下一步行动">
            <input
              style={INPUT_STYLE}
              value={form.nextAction}
              onChange={e => set('nextAction', e.target.value)}
              placeholder="如：等待笔试邮件 / 准备面试"
            />
          </Field>

          {/* Notes */}
          <Field label="备注">
            <textarea
              style={{ ...INPUT_STYLE, resize: 'vertical', minHeight: 64 }}
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="岗位信息、面试感想等"
            />
          </Field>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 4 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                border: '1px solid #e2e8f0',
                background: '#fff',
                borderRadius: 6,
                padding: '7px 18px',
                fontSize: 13,
                color: '#475569',
                cursor: 'pointer',
              }}
            >
              取消
            </button>
            <button
              type="submit"
              style={{
                background: '#3b82f6',
                border: 'none',
                borderRadius: 6,
                padding: '7px 18px',
                fontSize: 13,
                fontWeight: 600,
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              {initial ? '保存修改' : '添加申请'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobModal;
