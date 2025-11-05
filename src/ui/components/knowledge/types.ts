enum KnowledgeState {
  PENDING = 0,
  PROCESSING = 1,
  COMPLETED = 2,
  FAILED = 3,
}

const is_processing = (state: KnowledgeState) => {
  return [KnowledgeState.PROCESSING, KnowledgeState.PENDING].includes(state);
};

const is_completed = (state: KnowledgeState) => {
  return [KnowledgeState.COMPLETED].includes(state);
};

const is_failed = (state: KnowledgeState) => {
  return state === KnowledgeState.FAILED;
};

interface KnowledgeItem {
  id: string;
  source_type: string;
  summary: string;
  size: number;
  state: KnowledgeState
  state_desc: string;
  created_at: number;
  updated_at: number;
}

interface KnowledgeDetail extends KnowledgeItem {
  params: { [key: string]: any };
}

interface KnowledgeList {
  list: KnowledgeItem[];
}

export { KnowledgeState, is_processing, is_completed, is_failed };
export type { KnowledgeItem, KnowledgeDetail, KnowledgeList };
