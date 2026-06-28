import React from 'react';
import type { JobStore } from '../hooks/useJobStore';

interface Props {
  stats: JobStore['stats'];
}

const StatCard: React.FC<{ label: string; value: string | number; accent?: boolean }> = ({
  label,
  value,
  accent,
}) => (
  <div
    style={{
      background: accent ? '#eff6ff' : '#f8fafc',
      border: `1px solid ${accent ? '#bfdbfe' : '#e2e8f0'}`,
      borderRadius: 8,
      padding: '12px 16px',
      minWidth: 110,
      flex: '1 1 110px',
    }}
  >
    <div style={{ fontSize: 22, fontWeight: 700, color: accent ? '#2563eb' : '#1e293b', lineHeight: 1 }}>
      {value}
    </div>
    <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{label}</div>
  </div>
);

const StatsBar: React.FC<Props> = ({ stats }) => {
  const { total, interviewRate, offerCount, urgentCount, stageCounts, directionCounts } = stats;

  // Stage distribution bar
  const stageColors: Record<string, string> = {
    已投递: '#94a3b8',
    笔试中: '#f59e0b',
    面试中: '#3b82f6',
    已拿Offer: '#22c55e',
    已拒绝: '#ef4444',
  };

  const stages = ['已投递', '笔试中', '面试中', '已拿Offer', '已拒绝'];

  const topDirections = Object.entries(directionCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div style={{ padding: '12px 20px', background: '#fff', borderBottom: '1px solid #e2e8f0' }}>
      {/* 核心指标 */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
        <StatCard label="总申请数" value={total} />
        <StatCard label="面试转化率" value={interviewRate} accent />
        <StatCard label="已拿 Offer" value={offerCount} accent />
        <StatCard label="7天内截止" value={urgentCount} accent={urgentCount > 0} />
      </div>

      {/* 阶段分布 */}
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 240px' }}>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            阶段分布
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {stages.map(s => {
              const count = stageCounts[s as keyof typeof stageCounts] ?? 0;
              return (
                <div
                  key={s}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 12,
                    color: '#475569',
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: stageColors[s],
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                  {s}
                  <span
                    style={{
                      background: '#f1f5f9',
                      borderRadius: 4,
                      padding: '0 5px',
                      fontWeight: 600,
                      color: '#1e293b',
                    }}
                  >
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 方向分布 */}
        <div style={{ flex: '1 1 200px' }}>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            方向分布 Top5
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {topDirections.map(([dir, count]) => (
              <span
                key={dir}
                style={{
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  borderRadius: 4,
                  padding: '2px 8px',
                  fontSize: 12,
                  color: '#475569',
                }}
              >
                {dir} · {count}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
