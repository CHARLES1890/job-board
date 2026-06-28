export type Stage =
  | '已投递'
  | '笔试中'
  | '面试中'
  | '已拿Offer'
  | '已拒绝';

export const STAGES: Stage[] = ['已投递', '笔试中', '面试中', '已拿Offer', '已拒绝'];

export type Priority = '高' | '中' | '低';

export interface JobApplication {
  id: string;
  company: string;       // 公司名称
  role: string;          // 岗位名称
  direction: string;     // 岗位方向
  appliedDate: string;   // 投递日期 YYYY-MM-DD
  deadline: string;      // 截止日期 YYYY-MM-DD
  priority: Priority;    // 优先级
  notes: string;         // 当前备注
  nextAction: string;    // 下一步行动
  stage: Stage;
  createdAt: number;
  updatedAt: number;
}

export type SortKey = 'priority' | 'deadline' | 'createdAt';

export interface FilterState {
  sortKey: SortKey;
  sortAsc: boolean;
  directionFilter: string;
}
