import React from 'react';
import type { FilterState, SortKey } from '../types';

interface Props {
  filter: FilterState;
  setFilter: (f: Partial<FilterState>) => void;
  directions: string[];
  onAddNew: () => void;
}

const Header: React.FC<Props> = ({ filter, setFilter, directions, onAddNew }) => {
  return (
    <header
      style={{
        background: '#fff',
        borderBottom: '1px solid #e2e8f0',
        padding: '0 20px',
        height: 56,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo & Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 8 }}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
          <rect x="3" y="3" width="5" height="18" rx="1.5" fill="#3b82f6" />
          <rect x="10" y="7" width="5" height="14" rx="1.5" fill="#3b82f6" opacity="0.7" />
          <rect x="17" y="11" width="4" height="10" rx="1.5" fill="#3b82f6" opacity="0.45" />
        </svg>
        <span style={{ fontWeight: 700, fontSize: 16, color: '#1e293b', whiteSpace: 'nowrap' }}>
          求职进度看板
        </span>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Direction filter */}
      <select
        value={filter.directionFilter}
        onChange={e => setFilter({ directionFilter: e.target.value })}
        style={{
          border: '1px solid #e2e8f0',
          borderRadius: 6,
          padding: '4px 8px',
          fontSize: 13,
          color: '#475569',
          background: '#f8fafc',
          cursor: 'pointer',
        }}
      >
        <option value="">全部方向</option>
        {directions.map(d => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      {/* Sort */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <select
          value={filter.sortKey}
          onChange={e => setFilter({ sortKey: e.target.value as SortKey })}
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 6,
            padding: '4px 8px',
            fontSize: 13,
            color: '#475569',
            background: '#f8fafc',
            cursor: 'pointer',
          }}
        >
          <option value="deadline">按截止日期</option>
          <option value="priority">按优先级</option>
          <option value="createdAt">按投递时间</option>
        </select>
        <button
          onClick={() => setFilter({ sortAsc: !filter.sortAsc })}
          title={filter.sortAsc ? '升序' : '降序'}
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: 6,
            padding: '4px 8px',
            fontSize: 13,
            background: '#f8fafc',
            cursor: 'pointer',
            color: '#475569',
          }}
        >
          {filter.sortAsc ? '↑' : '↓'}
        </button>
      </div>

      {/* Add button */}
      <button
        onClick={onAddNew}
        style={{
          background: '#3b82f6',
          color: '#fff',
          border: 'none',
          borderRadius: 6,
          padding: '6px 14px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        + 新增申请
      </button>
    </header>
  );
};

export default Header;
