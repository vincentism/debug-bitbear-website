enum KnowledgeState {
  PENDING = 0,
  PROCESSING = 1,
  COMPLETED = 2,
  FAILED = 3,
}

interface KnowledgeItem {
  id: string;
  source_type: string;
  summary: string;
  size: number;
  state: KnowledgeState
  state_desc: string;
  CreatedAt: Date;
  UpdatedAt: Date;
}

interface KnowledgeDetail extends KnowledgeItem {
  params: { [key: string]: any };
}

interface KnowledgeList {
  list: KnowledgeItem[];
}

export { KnowledgeState };
export type { KnowledgeItem, KnowledgeDetail, KnowledgeList };
