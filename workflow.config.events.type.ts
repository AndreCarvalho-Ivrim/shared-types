import { CreateScheduleEvent } from "./schedule.type"
import { HandlerMapType, WorkflowNotificationEffectType } from "./workflow.config.type"

//#region CALENDAR EVENTS
export interface WFCalendarMultipleType{
  /** Id da posição em que se encontra o array */
  id: string,
  /** Condição para que cada nó seja considerado válido */
  condition?: string,
  /** Valor que será concatenado ao id do flowData quando no external_id do evento */
  external_id: string
}
export interface WFCalendarEventType {
  effects?: Array<WorkflowNotificationEffectType>,
  multiple?: WFCalendarMultipleType,
  appointment: WFCalendarEventAppointment
}
export interface WFCalendarEventAppointment extends Omit<CreateScheduleEvent, 'start' | 'end' | 'email' | 'guests' | 'tags'>{
  /** Caminho da data no flowData.data */
  start: string,
  /** Caminho da data no flowData.data */
  end?: string,
  /** Com suporte a shortcodes \@[] */
  tags?: string[],
  guests: {
    /**
     * Usuários a serem incluídos, podendo usar as mesmas regras de \
     * workflow.config.notification
     * - [@data_creator]                Criador do flow data
     * - [@data_owners]                 Responsáveis pelo flow data
     * - [@wf_owner]                    Responsável pelo workflow
     * - [@to:<contact1>[,<contact2>]]  Contato(s) pré-definido(s)
     * - 'path-to-contact'              Caminho para o registro dentro do flow_data.data 
     *                                  que contenha o contato
     */
    owner: string[],
    /**
     * Usuários a serem incluídos, podendo usar as mesmas regras de \
     * workflow.config.notification
     * - [@data_creator]                Criador do flow data
     * - [@data_owners]                 Responsáveis pelo flow data
     * - [@wf_owner]                    Responsável pelo workflow
     * - [@to:<contact1>[,<contact2>]]  Contato(s) pré-definido(s)
     * - 'path-to-contact'              Caminho para o registro dentro do flow_data.data 
     *                                  que contenha o contato
     */
    guest: string[]
  }
}
export interface WFDeleteFromCalendarEventType{
  effects?: Array<WorkflowNotificationEffectType>,
  multiple?: WFCalendarMultipleType,
  /**
   * Utilizado apenas quando não usar a prop multiple, e o external_id do flowData com o evento \
   * for formado pela concatenação(com #) do flow_data_id(padrão) + algum valor dinâmico
   */
  single_external_id?: string
}
//#endregion CALENDAR EVENTS
export interface ReplicateFlowDataRelateType{
  id: string,
  /**
   * Por padrão a referência trará o _id
   * 
   * ```{ 'prop-to-save': 'ref-value' }```
   */
  resume?: Record<string, string>
}
export interface ReplicateFlowDataEffectType{
  condition?: string,
  breakExec?: boolean,
  replace: Record<string, any>
}
export interface IAboutReplicateFlowData{
  mode: 'query' | 'condition',
  query?: Record<string, {
    type: 'in' | 'nin' | 'not' | 'text',
    /** REF */
    value: any,
    /** Se for true, o value será um valor direto e não uma referência. */
    static?: boolean
  }>,
  condition?: string,
  exclude_main?: boolean,
  abort_message?: string,
  relate?: boolean
}
export interface ReplicateFlowDataType{
  /**
   * Adicionar explicitamente a regra de replicação, Para usá-lo preencha a prop e \
   * adicione ```_inner_data``` na ```ref```.
   **/
  inner_data?: Record<string, any>[],
  /**
   * Campo referência para replicação, podendo ser um array ou number(que será usado \
   * Array.from({ length: number }) para converter em array)
   **/
  ref: string,
  /**
   * Por padrão a função limpa o campo utilizado para gerar as replicações, \
   * mas caso esta opção seja marcada como true, o valor será mantido
   */
  keep_ref_value?: boolean
  /** 
   * { 'campo-replicado': 'destino-do-campo' }
   * 
   * 
   * **Utilitários**
   *
   * - A referência considera valores dentro do array, e para acessar valores fora \
   * do array utilize _parent na 'campo-replicado'.
   * - Você pode usar '_' para passar o conteúdo inteiro da posição (caso o valor da \
   * posição for undefined será considerado o valor 0).
   * - No valor 'destino-do-campo' você pode usar o prefixo '+' para concatenar valores \
   * de string ou number com o index do loop.
   * - No valor 'destino-do-campo' você pode declarar outras agregações como de data com \
   * a notação ```{ '-- key --': '(date:+1m)target' }```. Neste exemplo buscaria uma data \
   * e somaria o valor de 1 mês.
   * - No key 'campo-replicado' você pode iniciar a string com o prefixo '?' para que só \
   * seja adicionado o valor caso a referência seja um valor válido
   * */
  replace: Record<string, string>
  effects?: ReplicateFlowDataEffectType[],
  /**
   * Relacionar replicações. Essa funcionalidade irá colocar \
   * ponteiros de referência em cada uma das replicações para \
   * se referênciar as demais
   */
  relate?: ReplicateFlowDataRelateType,
  /**
   * Esse laço do array(ref) será redirecionado para o registro de origem (principal) \
   * condition: utilizado para validar se o laço deverá redirecionado para o registro de origem, utilize _index para validar com index do laço \
   * breakExec: utilizado para interromper a execução do laço e não gerar um novo registro a partir dele
   */
  enriched_main?: {
    condition?: string,
    breakExec?: boolean
  },
  /**
   * Abortar replicação \
   * mode: tipo de validação \
   * query: utilizado para fazer uma busca no banco de dados e validar se já existe um registro nesses parametros, se sim não será criado, o main será ignorado na busca \
   * condition: utilizado para validar se o registro deverá ser criado \
   * exclude_main: utilizado para excluir o registro principal caso a condição ou query não seja atendida (necessario o enriched_main para que faça sentido), 
   */
  abort?: IAboutReplicateFlowData | IAboutReplicateFlowData[]
}
export interface ConsolidateFlowDataEventType{
  query?: any,
  /** referência dos campos de associação */
  match: string[],
  /** tratamentos possíveis para lidar com o merge */
  merge: Array<{
    /** strc baseado no registro novo */
    condition?: string,
    rightCondition?: string,
    leftCondition?: string,
    /**
     * (default: left-join)
     * 
     * Qual será o registro usado como base.
     * - Left: encontrado no banco através do match
     * - Right: registro atual
     */
    mode?: 'left-join' | 'right-join'
    /**
     * Campos que serão mesclados. Se refere ao registro oposto \
     * ao que está sendo utilizado como base no [mode]
     * - overwrite = sobrescreve o campo
     * - merge:array = força a união gerar um array
     * - merge:unique = faz a união de dois arrays e garante que os valores sejam unicos
     **/
    join: Record<string, 'overwrite' | 'merge:array' | 'merge:unique' | `merge:unique-by:${string}`>,
    /** Se for true interrompe a execução após match */
    breakExec?: boolean
  }>,
  /** Efeitos no valor recebido pelo consolidate */
  effects_before?: Array<{
    condition?: string,
    /** { 'ref-que-sera-salvo': 'ref-do-valor-que-sera-copiado' } */
    append_values: Record<string, string>,
  }>
  effects?: Array<{
    condition?: string,
    append_values: Record<string, any>,
    /**
     * Interrompe os próximos appends caso o atual de match \
     * default: true, para não interromper passe false
     * */
    breakExec?: boolean
  }>
}
export interface ToAffectFlowDataEventType{
  query?: Record<string, {
    type: 'in' | 'nin' | 'not' | 'text',
    /** REF */
    value: any,
    /** Se for true, o value será um valor direto e não uma referência. */
    static?: boolean
  }>,
  effects: {
    condition?: string,
    append_values?: Record<string, any>,
    /** Caso tiver append_values, e resetHistory for true o history do flowData será resetado(mantido) */
    reset_history?: boolean,
    /** Forçar o disparo de uma trigger */
    trigger_event?: {
      /** Primeiro parâmetro de match para localizar o evento */
      name: string,
      /** Fazer match por condição */
      find_by_condition?: string
    }
  }[],
  effects_on_this?: {
    condition?: string,
    /** always (default) */
    only?: 'always' | 'success' | 'fail',
    append_values: Record<string, any>
  }[]
}
export interface FillLocationLatLogEventType{ 
  /** Qual será a base atualizada */
  base: 'flow-data' | 'flow-entity' | 'extensive-flow-entity',
  /** Nome da entidade dinâmica caso [base] = 'flow-entity' | 'extensive-flow-entity' */
  ref?: string,
  /** Referência dos campos que receberão a latitude e longitude */
  target: { lat: string, long: string },
  /**
   * Referência dos campos que tem as informações necessário para obter a lat-long e \
   * do campo que registra endereços inválidos.
   **/
  info: { street: string, city: string, invalid: string },
  /**
   * Caso esteja rodando este evento de forma assincrona você pode configurar uma entidade dinâmica \
   * para armazenar o status do trabalho.
   * 
   * É recomendado usar, pois além de ter o status da última execução essa entidade impede que rode \
   * este evento duas vezes ao mesmo tempo.
   **/
  control_entity?: FillLocationLatLogControlEntity
}
export interface FillLocationLatLogControlEntity{
  /** Nome da entidade dinâmica */
  name: string,
  /** 
   *  Timeout para desconsiderar um status de ativo(importante para impedir que o status fique \
   *  travado por falha de atualização)
   **/
  timeout: { time: 30 }
}
interface RequestExternalRestriction{
  condition: string,
  mode: 'error' | 'abort',
  /** Válido caso mode === 'error' */
  error_message?: string,
}
interface RequestExternalEffect{
  /** default: success */
  only?: 'success' | 'fail' | 'always',
  append_values?: Record<string, {
    value: any,
    /**
     * default: static = false
     * 
     * Quando static = true, quer dizer que estamos adicionando o valor \
     * hardcode, quando não, é a referência do valor na resposta.
     * 
     * Exemplo static:
     * append_values: { name: 'Hello World' }
     * flow_data: { name: 'Hello World' }
     *  
     * Exemplo não static:
     * resposta: { content: 'Hello World' }
     * append_values: { name: 'content' }
     * flow_data: { name: 'Hello World' }
     */
    static?: boolean
  }>
  /**
   * Válido apenas se only === 'fail' ou 'always'
   * ```{ 'condition': 'message' }```
   **/
  error_message?: Record<string, string>,
  breakExec?: boolean
}
export interface RequestExternalApiEvent{
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  headers?: any,
  body?: any,
  restrictions?: RequestExternalRestriction[], 
  /**
   * Objetivo: De-Para de como tratar a resposta.
   * 
   * ``` { 'path-no-flow-data': { value: 'path-na-resposta' ou valor hardcode, static: bool para ativar o modo hardcode } } ```
   **/
  effects: RequestExternalEffect[]
}
export interface SendWhatsappMessagesEvent{
  restrictions?: RequestExternalRestriction[], 
  /**
   * Objetivo: De-Para de como tratar a resposta.
   * 
   * ``` { 'path-no-flow-data': { value: 'path-na-resposta' ou valor hardcode, static: bool para ativar o modo hardcode } } ```
   **/
  effects?: RequestExternalEffect[],
  concluded_step_id: string,
  not_answered_step_id?: string,
  control_errors?: {
    /**
     * A entidade deve conter as seguintes propriedades:
     * ```ts
     * {
     *    error: string
     *    translate?: string
     *    status: string
     *    can_retry: boolean
     *    is_default: boolean
     * }
     * ```
     */
    entity_id: string
  },
  /**
   * Valores que irão gerar o contact_data. Obs:
   * - Por padrão já é adicionado o campo ```flow_data_id```
   * - Os valores em string são referência do flowData utilizando getRecursiveValue
   * - Para adicionar valores dinâmicos passe no value o objecto com a prop static = true, e \
   * o conteúdo na prop value. Se passar static = false, o value continuará sendo usado para ref \
   * do flowData
   **/
  dynamic_contact_data?: Record<string, string | SendWhatsappMessageDynamicContactDataValue>,
  data_exception?: {
    exception: string,
    additional_datas?: Record<string, any>
  }
}
export interface SendWhatsappMessageDynamicContactDataValue{
    static: boolean,
    value: any,
    formatting?: { mode: 'moment', format: string }
  }
export interface RequestExternalDBEvent{
  db_host: string,
  db_port: string,
  db_user: string,
  db_password: string,
  db_name: string,
  query: string,
  restrictions?: RequestExternalRestriction[],
   /**
   * Objetivo: De-Para de como tratar a resposta.
   * 
   * ``` { 'path-no-flow-data': { value: 'path-na-resposta' ou valor hardcode, static: bool para ativar o modo hardcode } } ```
   **/
  effects: RequestExternalEffect[],
  params?: string[]
}
export interface RelationshipWithFlowEntityEvent {
  entity_id: string,
  /**
   * Com suporte a shortcodes.
  */
  query: any,
  mode: 'find-one' | 'find-many' | 'count', 
  /**
   * A resposta da query virá no formato: \
   * ```
   * {
   *   result: boolean,
   *   response: string,
   *   data: {
   *     // O datas virá de acordo com o mode selecionado
   *     datas: {} | [] | undefined,
   *     total: number
   *   }
   * }
   * ```
   */
  effects: RelationshipWithFlowEntityEventEffect[],
}
export interface RelationshipWithFlowEntityEventEffect{
    /** default: success */
    only?: 'success' | 'fail' | 'always',
    append_values?: Record<string, {
      value: any,
      /**
       * default: static = false
       * 
       * Quando static = true, quer dizer que estamos adicionando o valor \
       * hardcode, quando não, é a referência do valor na resposta.
       * 
       * Exemplo static:
       * append_values: { name: 'Hello World', static: true }
       * flow_data: { name: 'Hello World' }
       *  
       * Exemplo não static:
       * resposta: { content: 'Hello World' }
       * append_values: { name: 'content' }
       * flow_data: { name: 'Hello World' }
       */
      static?: boolean,
      handlers?: HandlerMapType[]
    }>
    /**
     * Válido apenas se only === 'fail'
     * ```{ 'condition': 'message' }```
     * 
     * Caso não queira usar as conditions para multiplas mensagens de erro \
     * utiliza a chave 'true' para utilizar a mensagem como padrão
     **/
    error_message?: Record<string, string>,
    breakExec?: boolean,
    condition?: string,
    trigger_event?: {
      /** Primeiro parâmetro de match para localizar o evento */
      name: string,
      /** Fazer match por condição */
      find_by_condition?: string
    }
  }
  interface IReplaceFormatDate {
    type: 'date',
    formatting: string
  }
  interface IReplaceFormatMoney {
    type: 'money',
    formatting: 'USD'
  }
  interface IReplaceFormatFlatten {
    type: 'flatten';
    /** Separador para concatenar arrays (padrão: ', ') */
    arraySeparator?: string;
    /** Caractere usado no lugar do ponto para achatar (padrão: '_') */
    nestedSeparator?: string;
    /** Se true, remove a chave original após achatar (padrão: true) */
    removeOriginal?: boolean;
  }
  export interface IStringTransformation {
    /** Texto ou regex a ser buscado no valor original */
    search: string | RegExp;
    /** 
     * Texto que substituirá o trecho encontrado. \
     * Se não informado, remove o trecho (equivalente a `replaceWith: ''`).
     */
    replaceWith?: string;
    /** 
    * Se true, substitui todas as ocorrências (comportamento global). \
    * Padrão: false (apenas a primeira ocorrência). \
    */
    replaceAll?: boolean;
  }
  export interface IValueReplaceCondition {
    condition: string,
    value: string,
    type?: 'dynamic' | 'static'
  }

  export interface IReplacerConfig {
    type: 'dynamic' | 'static',
    value?: string | IValueReplaceCondition[],
    format?: IReplaceFormatDate | IReplaceFormatMoney | IReplaceFormatFlatten,
    transforms?: IStringTransformation[];
  }
  export interface FillInPdfTemplateEventType{
    filename: string,
    template_url: string,
    replacers: Record<string, string | IReplacerConfig>,
    effects: {
      success: {
        path_to_save_file: string,
        is_array?: boolean,
        /** válido apenas se is_array = true */
        marge_array?: boolean,
        append_values?: Record<string, any>,
        is_temp_path?: boolean
      },
      fail: {
        path_to_save_error: string,
        append_values?: Record<string, any>
      },
      always?: Record<string, any>
    }
  }

/**
 * Interpretação de documento via N8N, persistindo na linha da FlowEntity
 * (não no FlowData do cliente). Paths de leitura/gravação vêm em `params`.
 *
 * Exemplo flat (IA Tax): url_path = "url", path_to_save_interpretation = "ai_interpretation"
 */
export interface InterpretDocumentEventType {
  /** URL base do N8N. Ex: https://ivrim.app.n8n.cloud */
  baseUrl: string;
  /** Bearer token para autenticação no webhook N8N */
  token?: string;
  /** Path do webhook. Ex: /webhook/nf-analysis */
  path: string;
  /**
   * Valor do campo tipo_documento no formulário do N8N.
   * Vazio em /webhook/nf-analysis: o evento usa a extensão (pdf ou xml).
   * Em /webhook/financial-statements: obrigatório e só livro_caixa, dre ou balanco.
   */
  tipo_documento?: string;
  /** Workflow dono da entity */
  flow_id: string;
  /** Chave da entity (ex.: sales_records) */
  entity_key: string;
  /** _id da linha do documento na entity */
  document_id: string;
  /**
   * Ajuste opcional do JSON antes de gravar o sucesso.
   * Só existe na chamada em runtime; não faz parte da config persistida do workflow.
   * A falha não passa por aqui.
   */
  normalizeInterpretation?: (interpretation: unknown) => unknown;
  /** De onde ler o arquivo dentro do `data` (row da entity) */
  file: {
    /** Caminho até a URL do arquivo. Ex: url */
    url_path: string;
    /** Caminho até o nome do arquivo (opcional). Default: documento.pdf */
    filename_path?: string;
  };
  effects: {
    success: {
      /** Onde gravar a interpretação retornada pelo N8N */
      path_to_save_interpretation: string;
      /** Onde gravar o status (opcional) */
      path_to_save_status?: string;
      /** Valor do status em sucesso. Default: completed */
      status_value?: string;
    };
    fail: {
      /** Onde gravar a mensagem de erro (opcional) */
      path_to_save_error?: string;
      /** Onde gravar o status (opcional) */
      path_to_save_status?: string;
      /** Valor do status em falha. Default: error */
      status_value?: string;
    };
  };
}
