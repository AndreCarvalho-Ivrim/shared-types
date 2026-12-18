import { StepItemType } from "../../step.item.field.type"
import { StepViewType } from "../../step.item.view.type"

export type NpsFlowDataStatus = 'Ag. Resposta' | 'Pesquisa Respondida';

export interface NpsSurveyType{
  _id: string,
  name: string,
  description: string,
  email_image: string,
  header_image: string,
  footer_image: string,
  fields: (StepItemType | StepViewType)[]
}

export interface NpsDispatchTarget{
  client_id: string,
  client_name: string,
  /** vazio = todos da empresa */
  category_ids: string[]
}

export interface NpsBatchType{
  _id: string,
  code: string,
  survey_id: string,
  survey_name: string,
  targets: NpsDispatchTarget[],
  total_sent: number,
  sent_at: string,
  sent_by: string,
  /** dias que a notificação fica fixa no hub */
  notification_days?: number
}

export interface NpsFlowData{
  process_number: string,
  status: NpsFlowDataStatus,
  user_id: string,
  name: string,
  email: string,
  client_id: string,
  client_name: string,
  category_name: string,
  survey_id: string,
  survey_name: string,
  survey_email_image: string,
  batch_id: string,
  batch_code: string,
  sent_at: string,
  answered_at?: string,
  notify?: 'nps-survey' | null
}

export interface NpsSurveyResponseType{
  _id: string,
  survey_id: string,
  batch_id: string,
  flow_data_id: string,
  client_id: string,
  response: Record<string, any>
}

export type NpsStatisticsRow = Pick<NpsFlowData,
  'process_number' | 'status' | 'name' | 'email' | 'client_id' | 'client_name' | 'category_name' |
  'survey_id' | 'survey_name' | 'batch_id' | 'batch_code' | 'sent_at' | 'answered_at'
> & { _id: string };
