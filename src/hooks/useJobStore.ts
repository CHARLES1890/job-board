import { useState, useCallback } from 'react';
import type { JobApplication, Stage, FilterState, SortKey } from '../types';
import { SEED_DATA } from '../data/seedData';

const STORAGE_KEY = 'job-board-v1';

function loadFromStorage(): JobApplication[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as JobApplication[];
    }
  } catch {
    // ignore
  }
  // 首次加载写入种子数据
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
  return SEED_DATA;
}

function saveToStorage(apps: JobApplication[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
}

function generateId(): string {
  return `app-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export interface JobStore {
  applications: JobApplication[];
  filter: FilterState;
  setFilter: (f: Partial<FilterState>) => void;
  addApplication: (app: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateApplication: (id: string, updates: Partial<Omit<JobApplication, 'id' | 'createdAt'>>) => void;
  deleteApplication: (id: string) => void;
  moveApplication: (id: string, stage: Stage) => void;
  getByStage: (stage: Stage) => JobApplication[];
  stats: {
    total: number;
    interviewCount: number;
    offerCount: number;
    urgentCount: number;
    interviewRate: string;
    stageCounts: Record<Stage, number>;
    directionCounts: Record<string, number>;
  };
}

export function useJobStore(): JobStore {
  const [applications, setApplications] = useState<JobApplication[]>(loadFromStorage);
  const [filter, setFilterState] = useState<FilterState>({
    sortKey: 'deadline',
    sortAsc: true,
    directionFilter: '',
  });

  const setFilter = useCallback((f: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...f }));
  }, []);

  const persist = useCallback((apps: JobApplication[]) => {
    setApplications(apps);
    saveToStorage(apps);
  }, []);

  const addApplication = useCallback(
    (app: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = Date.now();
      const newApp: JobApplication = { ...app, id: generateId(), createdAt: now, updatedAt: now };
      persist([...applications, newApp]);
    },
    [applications, persist]
  );

  const updateApplication = useCallback(
    (id: string, updates: Partial<Omit<JobApplication, 'id' | 'createdAt'>>) => {
      persist(
        applications.map(a =>
          a.id === id ? { ...a, ...updates, updatedAt: Date.now() } : a
        )
      );
    },
    [applications, persist]
  );

  const deleteApplication = useCallback(
    (id: string) => {
      persist(applications.filter(a => a.id !== id));
    },
    [applications, persist]
  );

  const moveApplication = useCallback(
    (id: string, stage: Stage) => {
      persist(
        applications.map(a =>
          a.id === id ? { ...a, stage, updatedAt: Date.now() } : a
        )
      );
    },
    [applications, persist]
  );

  const sortedApps = useCallback(
    (apps: JobApplication[]) => {
      const priorityOrder: Record<string, number> = { 高: 0, 中: 1, 低: 2 };
      return [...apps].sort((a, b) => {
        const key: SortKey = filter.sortKey;
        let cmp = 0;
        if (key === 'priority') {
          cmp = (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3);
        } else if (key === 'deadline') {
          cmp = a.deadline.localeCompare(b.deadline);
        } else {
          cmp = a.createdAt - b.createdAt;
        }
        return filter.sortAsc ? cmp : -cmp;
      });
    },
    [filter]
  );

  const getByStage = useCallback(
    (stage: Stage) => {
      let apps = applications.filter(a => a.stage === stage);
      if (filter.directionFilter) {
        apps = apps.filter(a => a.direction === filter.directionFilter);
      }
      return sortedApps(apps);
    },
    [applications, filter, sortedApps]
  );

  // Stats
  const today = new Date();
  const sevenDaysLater = new Date(today);
  sevenDaysLater.setDate(today.getDate() + 7);
  const todayStr = today.toISOString().slice(0, 10);
  const sevenDaysStr = sevenDaysLater.toISOString().slice(0, 10);

  const total = applications.length;
  const interviewCount = applications.filter(a => a.stage === '面试中').length;
  const offerCount = applications.filter(a => a.stage === '已拿Offer').length;
  const urgentCount = applications.filter(
    a =>
      a.deadline >= todayStr &&
      a.deadline <= sevenDaysStr &&
      a.stage !== '已拿Offer' &&
      a.stage !== '已拒绝'
  ).length;

  const appliedOrBeyond = applications.filter(
    a => a.stage !== '已拒绝'
  ).length;
  const interviewRate =
    appliedOrBeyond > 0
      ? ((interviewCount / appliedOrBeyond) * 100).toFixed(0) + '%'
      : '0%';

  const stageCounts = {} as Record<Stage, number>;
  for (const a of applications) {
    stageCounts[a.stage] = (stageCounts[a.stage] ?? 0) + 1;
  }

  const directionCounts: Record<string, number> = {};
  for (const a of applications) {
    directionCounts[a.direction] = (directionCounts[a.direction] ?? 0) + 1;
  }

  return {
    applications,
    filter,
    setFilter,
    addApplication,
    updateApplication,
    deleteApplication,
    moveApplication,
    getByStage,
    stats: {
      total,
      interviewCount,
      offerCount,
      urgentCount,
      interviewRate,
      stageCounts,
      directionCounts,
    },
  };
}
