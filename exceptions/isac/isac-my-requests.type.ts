export type MyRequestsStatusGroup = 'in_progress' | 'awaiting_approval' | 'awaiting_receiving' | 'finished' | 'disapproved';

export interface MyRequestsFields{
  identifier: string,
  status: string,
  description?: string,
  channel?: string,
  cost_centers?: string,
  items?: string,
  item_name?: string,
  item_quantity?: string,
  needed_date?: string,
  expected_delivery?: string,
  value?: string,
  track?: string,
  request_type?: string,
}

export interface MyRequestsTimelineStep{
  id: string,
  name: string,
}

export interface MyRequestsConfig{
  fields: MyRequestsFields,
  requester_field?: string,
  timeline_steps: MyRequestsTimelineStep[],
  /** Linha do tempo do pedido em lote (fields.request_type = 'Lote') */
  lot_timeline_steps?: MyRequestsTimelineStep[],
  status_groups: Record<MyRequestsStatusGroup, string[]>,
  responsible_by_status?: Record<string, string>,
  hidden_tracks?: string[],
}

export interface MyRequestsHistoryEntry{
  step_id: string,
  date: string,
  description?: string,
  status?: string,
  user_name?: string,
}

export interface MyRequestsRow{
  _id: string,
  current_step_id: string,
  created_at: string,
  updated_at: string,
  history: MyRequestsHistoryEntry[],
  data: Record<string, any>,
}
