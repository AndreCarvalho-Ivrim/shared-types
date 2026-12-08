import { ExternalRequestSchema, FlowEntityInfo, FlowEntitySchemaInfo, FlowEntitySubSchema, IntegrationExcelColumnTypeType, PermissionType, QuickUpdateConfigType, StepActionConfirmType, StepItemAttrMaskType, StepItemType, StepSlaType, StepViewTasksType, ThemeColorType } from "."
import { FlowMessageFnCallTrigger } from "./flow_message.type";
import { AvailableIcons } from "./icon.type";
import { ReportAnalyticsFormatAndOrTranslate } from "./report.type";
import { WorkflowConfigRulesType } from "./workflow.config.rules.type";
import { WorkflowTriggerType, AvailableTriggerEffects, WorkflowIvrimNotes } from "./workflow.config.triggers.type";

export type AvailableServicesType = 'email' | 'whatsapp' | 'sms' | 'chatbot' | 'omie' | 'rds_marketing' | 'ias' | 'n8n' | 'clicksign';
export type AvailableViewModeType = 'kanban' | 'table' | 'dashboard' | 'group' | 'resume' | 'redirect';
export type WorkflowConfigFilterRefType = '@user.name' | '@user.email' | '@owner.name' | '@owner.email' | '@created_at' | '@step_id' | string
export interface WorkflowConfigFilterType {
  name: string,
  /**
   * - text: Pesquisa case incesitive por aproximação (includes)
   * - select: Pesquisa por palavra exata (===)
   * - not: Não é a palavra exata (oposto de select [!==])
   * - date: Comparação por range de data (startDate, endDate)
   * - date-in: Oposto do anterior, é passado apenas 1 data, e deve ter duas refs \
   * onde a primeira é data inicial e a segunda afinal, e a verificação testa se a \
   * data passada está dentro do range do banco
   * - list: Lista de opções (in)
   * - not-list: Não está na lista de opções (nin)
   * - array-object: Verifica se dentro de um array, se algum elemento dele da match com o value passado
   */
  type: 'text' | 'select' | 'not' | 'date' | 'list' | 'not-list' | 'strc' | 'date-in' | 'elem-match' | 'exists',
  /** Veja a tipagem de WorkflowConfigFilterRefType para ver opções pré-definidas */
  ref: WorkflowConfigFilterRefType | WorkflowConfigFilterRefType[],
  options?: string[] | { value: string, name: string }[],
  /** somente autocomplete.mode = 'distinct' */
  autocomplete?: string,
  /**
   * Valor inicial de um filtro. Valores pré-definidos:
   * 
   * - \@last-few-months-until-today:{N}: Caso esteja usando o type=date você pode usar este \
   * default value para pegar um range de data de {N}(substituir por um número) meses atrás \
   * até o dia atual.
   * - \@now: Caso esteja usando o type=date você pode usar este default value para pegar a \
   *  data atual.
   */
  defaultValue?: any,
  custom_input?: { mode: 'qrcode' },
  /** Máscara opcional para o valor digitado no input de filtro */
  mask?: StepItemAttrMaskType
}
export interface WorkflowNotificationEffectType{
  /**
   * Efeito aplicado após envio:
   * - always(default): Sempre
   * - success: Apenas se bem sucedido
   * - error: Apenas se falhar
   */
  only?: "always" | "success" | "error",
  condition?: string,
  /** { ['flow-data-key']: \<value-to-add> } */
  append_values: Record<string, any>
}
export interface WorkflowConfigNotificationTargetType {
  /** Entidade single para pegar os emails */
  single_entity: string,
  /** Campo dentro da entidade que contém os emails */
  target?: string,
  conditional_targets?: {
    condition: string
    target: string
  }[]
}
export interface WorkflowConfigNotificationType {
  name: string,
  condition: string,
  /**
   * Caso não tenha um template personalizado, você pode usar o \
   * \@default-notification, criado o corpo pelo parametro description \
   * e inserindo shortcodes dentro dele para pegar dados personalizado \
   * dos replacers.
   */
  template_id: string,
  type: 'email' | 'message',
  /**
   * Utilitários no valor:
   * - (date): utilizar para formatar uma data do padrão YYYY-MM-DD p/ DD/MM/YYYY
   * - |: para adicionar um valor padrão se o referido for inválido
   * - #\<val\>:\<traslate\>: utilize o # para marcar traduções, com o primeiro valor sendo o valor de match, \
   * e após os : o valor de substituição
   */
  params: Record<string, string>,
  replacers?: Record<string, string | {
    codition?: string,
    value: string,
    static?: boolean
  }[]>,
  /** Anexo, com suporte a separado por virgula para referênciar mais de uma fonte de anexo */
  attachment?: string,
  /** Propriedade auxiliar a attachment. Com ela você faz o apontamento para o local onde terá os nomes dos anexos */
  attachment_names?: string,
  /**
   * - [@data_creator]                  Criador do flow data
   * - [@data_owners]                   Responsáveis pelo flow data
   * - [@wf_owner]                      Responsável pelo workflow
   * - [@group-permission:<N>[<N>,...]] Apontar para usuários com base na(s) permissão(ões) do wf
   * - [@to:<contact1>[,<contact2>]]    Contato(s) pré-definido(s)
   * - [@actions:]                      Ações do GroupPermission
   * - 'path-to-contact'                Caminho para o registro dentro do flow_data.data que contenha 
   *                                    o contato
   */
  target?: '@data_creator' | '@data_owner' | '@wf_owner' | '@group-permission:<N>' | string | WorkflowConfigNotificationTargetType,
  /** Segue as mesmas regras do target */
  conditional_targets?: { condition: string, target: string }[],
  default_target?: string[],
  separate_shipping?: true | {
    /** O $this e o target */
    condition?: string,
    /** utilize para substituir o $this como chave */
    reference_this?: string
    handlers?: AllHandlersType,
  },
  /** Emails que serão bloqueados de receber essa notificação */
  blacklist?: string[],
  effects?: Array<WorkflowNotificationEffectType>,
  calendar?: {
    /**
     * Utilizado para identificar o evento dentro do calendário
     */
    id: string,
    /**
     * Título do evento. Suporta shortcodes: "Reunião com @[supplier_name]"
     */
    summary: string,
    /**
     * Caminho no flowData.data para a data de início. Ex: "date_start"
     */
    start: string,
    /**
     * Caminho no flowData.data para a data de fim. Ex: "date_end"
     * Se não informado, usa o mesmo valor de start + 1 hora
     */
    end?: string,
    /**
     * Descrição do evento. Suporta shortcodes.
     */
    description?: string,
    /**
     * Localização do evento. Suporta shortcodes.
     */
    location?: string,
    /**
     * Caminho no flowData.data para os participantes.
     * Pode ser um campo string (email único) ou array de strings/objetos.
     * Se não informado, usa os próprios targets do email.
     * 
     * Para objetos, espera: { email: string, name?: string }
     */
    attendees?: string,
    /**
     * Organizador do evento.
     * Se não informado, usa o emailFrom da configuração do workflow.
     */
    organizer?: {
      name: string,
      email: string
    },
    /**
     * Duração em minutos, usado como fallback quando end não é informado.
     * Default: 60
     */
    duration_minutes?: number,
    /**
     * Método do convite iCalendar.
     * - REQUEST: Envia/atualiza o convite (padrão)
     * - CANCEL: Cancela o evento na agenda do destinatário
     * - UPDATE: Atualiza um evento existente
     */
    method?: 'REQUEST' | 'CANCEL' | 'UPDATE'
  }
}
export interface WorkflowConfigAutocomplete {
  name: string,
  mode: 'distinct' | 'search',
  ref: string,
  response?: Record<'__extends' | '__omit' | '__cumulative' | string, string | string[]>,
}
export interface WfConfigObserverBackupData{
  mode: 'create' | 'create-or-update' | 'update',
  /** Obrigatório se mode = 'create-or-update' | 'update' */
  matchs?: string[],
  /**
   * Válido apenas se houver matchs
   * - replace-all(default): substitui todos os valores
   * - replace-if-truth: só substitui os valores válidos
   */
  conflit?: 'replace-all' | 'replace-if-truth',
  /** Efeito colateral no flowData */
  effects?: {
    /** Efeito considerado apenas em caso de (sucesso, erro ou sempre respectivamente) */
    only: 'success' | 'error' | 'always',
    condition?: string,
    /** Valores que serão atualizados no flowData */
    values: Record<string, any>,
    /** Interromper os efeitos colaterais assim que o primeiro der match no condition */
    breakExec?: boolean
  }[]

}
export type FlowNetworkAppendValues = Record<string, {
  value: any,
  /** Utilize _target ou _origin \
   *  _target: alvo (data do wf ao qual está se conectando) - disponivel apenas em updates \
   *  _origin: origem (data do wf que fez a conexão) \
   *  _side: utilize para saber em qual lado está fazendo o append, 'target' ou 'origin'
   */
  condition?: string,
  /** overwrite (default) */
  mode?: 'overwrite' | 'merge-array'
}>
export type FlowNetworkFormatters = 'parseArray' | `stringToObjectArray:${string}`;
export interface FlowNetworkParams {
  flow_id: string,
  restrictions?: { where: any }[],
  /**
   * Ao usar esse parametro, ele criará vários flowDatas a partir de um array de objetos.
   */
  one_to_many?: {
    /** Referência do Array */
    ref: string,
    /** Usada para validar cada laço de interação do array */
    condition?: string
  },
  /** 
   * ``` { [data_id]: [target_id] } ``` 
   * 
   * - Se usar a notação ``` { ".": "." } ```, ou qualquer variação disso, estará fazendo \
   * referência a raiz do objeto (no caso o flowData.data)
   * 
   * - Caso esteja com a funcionalidade one_to_many, existirá o prefixo ```_parent.``` para \
   * acessar dados que estão fora do array
   * 
   * - É possível adicionar prefixo nas referências, como ```?``` do lado esquerdo para falar que \
   * o append só será realizado se tiver um valor válido para adicionar, ou +[] do lado direito, para \
   * falar que a inserção estará fazendo um push nos dados do outro lado no formato de array.
   * 
   * - É possível adicionar do lado esquerda ```??``` no meio de duas referências, para adicionar o primeiro \
   * valor ou o segundo caso o primeiro não seja válido.
   * 
   * - O lado esquerdo do match tem suporte aos codehelpers: \
   * 
   * - \@find
   * 
   * - \@count: A função count pode ser usada com parametros(1 ou no máximo 2) ou sem parametros:
   * > - sem parametros(que faz um count sem query no wf de destino).
   * > - Parametro ```padded:N```(valido apenas como primeiro parametro), com N sendo o número de casas que o número deve contemplar.
   * > - Parametro ```created_this_month``` para que o count conte apenas registros criados no mês atual.
   * > - String Condition, que será convertida em query.
   * - \@uppercase
   */
  match: Record<string, string>,
  /** Adicionar um valor no registro de destino */
  append_values?: {
    /** Utilize _target ou _origin \
     *  _target: alvo (data do wf ao qual está se conectando) - disponivel apenas em updates \
     *  _origin: origem (data do wf que fez a conexão) \
     *  _side: utilize para saber em qual lado está fazendo o append, 'target' ou 'origin'
     */
    condition?: string,
    /** Interrompe os próximos appends caso o atual de match */
    breakExec?: boolean,
    append_values: FlowNetworkAppendValues
  }[] | FlowNetworkAppendValues,
  /** 
   * [by-step]: irá usar a validação de um step(do target-wf) para receber os dados \
   * [public-route]: irá usar uma a validação de uma rota publica(do target-wf) para receber os dados \
   * [inner-data]: vai injetar os dados sem validação 
   */
  mode: 'by-step' | 'public-route' | 'inner-data',
  /** 
   * Se mode [by-step] = [web-id-do-step-target] \
   * Se mode [public-route] = [variant-da-public-route-post] \
   * Se mode [inner-data] será desconsiderado 
   */
  mode_key?: string,
  /** Necessário apenas se mode [by-step] e a etapa tiver mais de uma ação */
  action_key?: string
  /** Caso queira gerar algum efeito colateral no registro atual após realizar a transferẽncia */
  effect?: {
    /** 
     * ```{ [target_successfuly_id]: [origin_data_id] } ``` \
     * Especifica quais dados serão copiados para o registro de origem e onde. \
     * Utilize '*' para inverter a key e o value: [origin_data_id](key): [target_successfuly_id](value) \
     * Utilizer '**' para defirnir o [target_successfuly_id](value) como um valor estatico
     */
    success?: Record<string, any>
    /** 
     * Caso gere erro, onde quer armazenar a resposta de erro no registro de origem, \
     * e se quer colocar uma mensagem padrão, ou se não preenchido, usar a retorna no destino 
     */
    error?: {
      key: string,
      default?: string,
      append?: Record<string, any>
    }
  },
  /**
  * Utilizado para montar a query quer irá buscar um flowData para atualizar \
  * Não diponivel no one_to_many
  */
  where?: Record<string, string>
  /**
  * Utilizado para buscar uma lista(array) e atualizar o laço com o valor de match \
  * Diponivel apenas com o where
  */
  scope?: {
    ref: string,
    condition?: string
  },
  formatters?: Record<string, FlowNetworkFormatters>;
}
export type HandlerAppendType = {
  condition?: string;
  value: any;
  mode: 'overwrite' | 'merge';
  name: string | '@entity';
  static?: boolean,
  /** Caso utilize o name = '@entity', adicionar essa propriedade */
  entity_data?: WFConfigObserverDataEntity
}

export type HandlerMapType = {
  type: 'map';
  should_item?: {
    /** 
     * Condição para que o item atual do array seja processado e mantido.
     */
    condition: string,
    /**
     * Se condition for verdadeira, o item atual do array será processado e mantido. \
     * Se não, o item atual do array for removido, ou se ele deve ser ignorado.
     * */
    mode: 'remove' | 'skip',
  };
  /**
  * Utilizado para informar que será um novo item dentro do array \
  * Caso já tenha valores dentro do array não serão afetados por esse handler
  * */
  new_item?: boolean;
  /**
   * Substitui o this pelo valor informado \
   * Como o this pode está sendo usando dentro de outros contextos, para evitar conflitos utilize o reference_this
   * */
  reference_this?: string;
  /**
   * Caso o recurso for um object e possível adicionar valores \
   * Use this ou (reference_this) para se referir ao valor atual do array
   * */
  appends: HandlerAppendType[];
  /**
   * utilizado para passar os valores de array para o flowData \
   * */
  pass_values?: {
    /** Local onde está o recurso */
    path: string;
    /** Utilize $current para se referir ao valor atual caso for um array ou objeto */
    condition?: string;
    mode: 'overwrite' | 'merge';
    local_save: 'current' | 'flow_data',
    path_to_save: string,
    formatter?: 'json-parse'
  }[]
}

export type HandlerFindType = {
  type: 'find';
  /** Local onde está o recurso */
  path: string;
  /** Local onde salvar o valor encontrado (recurso) */
  path_to_save?: string;
  /** 
   * - Caso o recurso for um array, utilize a contidion para pegar um valor dentro dele \
   * - Utilize o $current para se referir ao valor atual do array
   * */
  condition?: string;
  /**
   * Caso o recurso for um object e possível adicionar valores \
   * Use $current para se referir ao valor atual do array
   * */
  appends?: HandlerAppendType[];
  /** 
   * Utilizado para não pegar notificação repetidas.
   */
  not_repeat?: string,
}

export type StringHandlerType = {
  type: 'string';
  /** Condição opcional para aplicar este handler (usa checkStringConditional) */
  condition?: string;
  /** Função a ser aplicada na string, atualmente apenas 'split' */
  fn: 'split';
  /** Se true, só executa se o valor de `value` existir na string */
  if_exists?: boolean;
  /** Valor usado como separador (no split) ou padrão a ser removido */
  value: string;
  /** Número de partes a descartar do início após o split */
  discard?: number;
  /** O que manter após o descarte: 'rest' (junção do restante) ou 'all' (array completo) */
  keep?: 'rest' | 'all';
  /** Se true, interrompe a execução de handlers após este */
  breakExec?: boolean;
  /** Alterar Local de salvamento */
  path_to_save?: string;
  reference_this?: string
};

export type AllHandlersType = (HandlerMapType | HandlerFindType | StringHandlerType)[];

export interface HandlersType {
  handlers: AllHandlersType,
  /**
   * Utilizado para salvar o array em processamento em outro local (propriedade) \
   * */
  path_to_save?: string
}
export interface WorkflowConfigObserverFnType {
  /** 
   * APPEND -> available reserved-words on type append
   * 
   * \@current_step_id: Para modificar a etapa do flow-data
   * 
   * EVENTS -> available names on type event
   * 
   * \@revalidate-when-updated-product: Evento válido apenas no FlowData, para revalidação de estoque na \
   * estrutura do WF Duzani.
   * 
   * \@search-and-fill-data-with-match: Evento válido apenas no FlowData, para consultar flowEntity auxiliar \
   * e preencher flowData com dados adicionais.
   * 
   * \@fill-additional-data-with-match: Evento válido apenas no FlowEntity, para atualizar dados no flow data.
   * 
   * \@flow-network: Evento válido apenas no FlowData, para conectar dois workflows
   * 
   * \@calendar-event: Evento válido apenas no FlowData, para gerar eventos no calendário da empresa
   * 
   * \@delete-from-calendar: Evento válido apenas no FlowData, para excluir eventosd do calendário
   * 
   * \@replicate: Evento válido apenas no FlowData, para replicar um registro em N
   * 
   * \@to-affect: Evento válido apenas no FlowData, para disparar efeitos em outros registros
   * 
   * \@consolidate: Evento válido apenas no FlowData, para unir registros
   * 
   * \@send-whatsapp-messages: Evento para disparar mensagens de whatsapp usando o chatbot
   * 
   * \@relationship-with-flow-entity: Evento para relacionar um flow-data com uma entidade dinâmica
   * 
   * \@fill-in-pdf-template: Evento para utilizar um docx e gerar um pdf
   * 
   * \@fn-exception: Disparar uma fn exception. É importante caso usar value = sync, que retorne o \
   * flowData atualizado.
   * 
   * \@generic-singleton: Evento para adicioanr um fn-exception na fila generica \
   */
  name: string,
  /**
   * O ref é utilizado em funções externas para referenciar este observer.
   */
  ref?: string,
  type: 'append' | 'backup' | 'event',
  execute: 'before' | 'after',
  condition?: string,
  unique?: boolean,
  /**
   * - Caso seja type === 'event', os valores válidos para o campo value \
   * são 'async'(default) ou 'sync', que definem se a requisição irá ou não \
   * esperar a resposta do evento.
   * - Caso seja type === 'backup' o value é ignorado
   * - Caso seja type === 'append' o value é o valor a ser adicionado
   * - Caso seja type === 'append' e value = \@entity é obrigatório informar o \
   * data com a configuração de como a entidade será integrada ao registro.
   * - Caso seja type === 'append' e value = \@handlers é obrigatório informar o \
   * data com a configuração de HandlerAppend.
   */
  value?: any,
  /** 
   * BACKUP(type)
   * Se a ideia for fazer um array de backups por flow-data, com o primeiro níve da entidade dinâmica \
   * sendo um sub-schema baseado no flow-data-id, não é necessário informar o data, mas caso contrário \
   * defina o data seguindo a tipagem de [WfConfigObserverBackupData]
   * 
   * EVENTS
   * 
   * \@search-and-fill-data-with-match
   * ```
   *  {
   *    // Caminho para um array em um subnível do registro
   *    scope: string,
   *    // { [ref. no flowData]: [ref. no flowEntity] }
   *    match: Record<string, string>,
   *    // { [ref. no flowData]: [ref. no flowEntity] }
   *    // Se add ! no começo da key-ref, o replace só ocorrerá se o campo não for preenchido no flowData
   *    // Se add ? no começo da value-ref, o replace só ocorrerá caso o campo seja válido no flowEntity
   *    replacers: Record<string, string>,
   *    // Nome da entidade dinâmica
   *    entity: string,
   *    // { [ref. no flowData]: [ref. no flowEntity] }
   *    // Caso não de match com nenhum valor da entidade dinâmica, salvar em flowEntity
   *    noMatchThenSave?: Record<string, string>,
   *    // [<ref.flowData>, <ref.flowEntity>]: Otimiza a pesquisa no flowEntity para buscar 
   *    // apenas dados relevantes
   *    filter?: [string, string]
   *  }
   * ```
   * 
   * \@fill-additional-data-with-match
   * ```
   *  {
   *    // Caminho para um array em um subnível do registro
   *    scope?: string,
   *    // { [ref. no flowEntity]: [ref. no flowData] }
   *    match: Record<string, string>,
   *    // { [ref. no flowEntity]: [ref. no flowData] }
   *    // Se add ? no começo da key-ref, o replace só ocorrerá caso o campo seja válido
   *    replacers: Record<string, string>,
   *    // Filtro do mongo para especificar os flowDatas atingidos
   *    query: any
   * }
   * ```
   * 
   * \@flow-network: seguir tipagem de [FlowNetworkParams]
   * 
   * \@webhook: o data deve conter a prop webhook com o slug da webhook chamada.
   * 
   * \@calendar-event: seguir a tipagem de [WFCalendarEventType]
   * 
   * \@delete-from-calendar: seguir a tipagem de [WFDeleteFromCalendarEventType]
   * 
   * \@replicate: seguir a tipagem de [ReplicateFlowDataType]
   * 
   * \@consolidate: seguir a tipagem de [ConsolidateFlowDataEventType]
   * 
   * \@to-affect: seguir a tipagem de [ToAffectFlowDataEventType]
   * 
   * \@fill-location-lat-long: seguir a tipagem de [FillLocationLatLogEventType]
   * 
   * \@request-external-api: seguir a tipagem de [RequestExternalApiEvent]
   * 
   * \@send-whatsapp-messages: seguir a tipagem de [SendWhatsappMessagesEvent]
   * 
   * \@relationship-with-flow-entity: seguir a tipagem de [RelationshipWithFlowEntityEvent]
   * 
   * APPEND -> required data on value = \@entity
   * 
   * \@entity: seguir tipagem de [WFConfigObserverDataEntity]
   * 
   * \@handlers: seguir a tipagem de [HandlersType]
   * 
   * \@fill-in-pdf-template: seguir a tipagem de [FillInPdfTemplateEventType]
   * 
   * \@fn-exception
   * ```
   * {
   *    "exception": <nome-da-exception>,
   *    "additional_datas"?: any
   * }
   * ```
   * \@generic-singleton
   * ```
   * {
   *    exception: <nome-da-exception>,
   *    additional_datas?: any
   *    limit_per_minutes?: number
   * }
   * ```
   */
  data?: any
}
export interface WFConfigObserverDataEntity {
  entity_key: string,
  /** Parâmetros de pesquisa do get-flow-entity-datas */
  request?: {
    find?: {
      key?: string,
      query?: {
        ref: WorkflowConfigFilterRefType | WorkflowConfigFilterRefType[],
        type: WorkflowConfigFilterType['type'],
        value: any
      }[]
    }
  },
  /** O que fazer quando receber a resposta */
  then: {
    /** Path de qual parte da resposta deseja acessar, se não for inserido, retornará a resposta inteira */
    get?: string,
    /**
     * Caso deseje parsear o objeto(ou array) de resposta, basta passar um \
     * Record<caminho-que-irá-salvar, conteúdo/caminho-na-resposta>. Para mencionar variáveis é necessário \
     * usar shortcodes \@[path-na-resposta]
     */
    parse?: Record<string, any>,
    /**
     * - Se não for passado throw, caso retorne um erro, ou o parametro [get] não seja satisfeito, \
     * será preenchido com undefined.
     * - Se for passado o valor \@current a mensagem de erro será disparada.
     * - Se for passado um valor diferente será emitida uma mensagem de erro com a mensagem \
     * descrita abaixo
     */
    throw?: string
  }
}
export interface ConfigViewModeColumnsType {
  /** 
   * É possível adicionar algumas palavras reservadas para uma renderização
   * customizada, como:
   * - \@user: Gera o avatar, com email e nome do usuário (criador do flow-data)
   * - \@owners(em-desenvolvimento): Gera os avatares aninhados com tooltip com nome e email (owners do flow-data)
   * - created_at: Data de criação do flow_data
   * - step: Etapa atual do flow_data
   * - \@title-and-subtitle:id_1,id_2: Usará dois campos para renderização usando o primeiro como titulo e o segundo 
   *   como subtitulo com uma letra um pouco menor
   */
  id: '@user' | '@owners' | 'created_at' | 'step' | '@title-and-subtitle:id_1,id_2' | string,
  name: string,
  type: IntegrationExcelColumnTypeType | 'tasks' | 'multi-progress' | '@link' | 'table',
  /**
   * Serve para fazer correspondência entre valores, exemplo, em um campo boolean:
   * 
   * 'true': 'Ativo' \
   * 'false': 'Inativo'
   * 
   * Podendo ter também, '_default' que define o valor padrão caso não seja satisfeito.
   */
  translate?: Record<string, string>,
  badge?: ColumnBadgeType,
  /**
   * "Edição Rápida" na coluna: o valor da coluna passa a funcionar como um
   * select — o usuário escolhe uma opção e a alteração é salva no backend com
   * uma request unitária (sem abrir o registro). Se a coluna também for `badge`,
   * o badge colorido vira o "gatilho" do select; senão, é o texto do valor.
   */
  quick_update?: ColumnQuickUpdateConfigType,
  /** _id do step */
  available_steps?: string[]
  data?: any
}
export interface ColumnQuickUpdateOptionType{
  value: string | number,
  name: string | number,
  /**
   * String conditional opcional — a opção só aparece quando satisfeita.
   */
  condition?: string,
  /**
   * Gates: se alguma `condition` for satisfeita, a opção fica desabilitada
   * (visível, não selecionável) com a `message` num tooltip.
   */
  disabled_if?: { condition: string, message: string }[],
}
export interface ColumnQuickUpdateConfigType extends QuickUpdateConfigType{
  options: ColumnQuickUpdateOptionType[],
  /** Texto do chip quando ainda não há valor (default: `Selecionar`). */
  placeholder?: string,
}
export interface ColumnBadgeType{
  light?: string[],
  success?: string[],
  primary?: string[],
  warning?: string[],
  danger?: string[],
  default?: 'light' | 'success' | 'primary' | 'warning' | 'danger'
}
type WorkflowFilterScopeFilter = Record<string, string | {
  type: WorkflowConfigFilterType['type'],
  /**
   * Além de valores hardcode, alguns notações que podem ser usadas são:
   * - \@me: para obter o id do usuário logado
   * - \@action_permissions: para obter as ações que o usuário pode realizar
   * - \@array-empty: para consultar se um array está vazio
   * - \@not-exists: para verificar se uma propriedade não existe
   */
  value: any
}>
export interface WorkflowFilterScopeSearchType {
  /** Por enquanto só suporta busca em flow-entities. Futuramente pode suportar flow-data etc. */
  request: 'flow-entities',
  /** [flow_id, entity_key], já resolvidos em tempo de config (ex: this.getId('workflow'), this.utils.flow_matrix_id) */
  target: [string, string],
  /**
   * Query pra encontrar o(s) registro(s) na entidade alvo. Suporta o \
   * shortcode \@user_id (id do usuário logado).
   */
  query: Record<string, any>,
  effect: (
    | { mode: 'fail', error_message: string }
    | { mode: 'not-found', error_message: string }
    | {
      mode: 'success',
      /**
       * - find-first: pega o primeiro registro encontrado
       * - find-last: pega o último registro encontrado
       * - find-where:<strc>: pega o primeiro registro cuja string-conditional seja verdadeira
       * - merge: combina todos os registros encontrados, cada campo vira um array com os valores de todos eles
       */
      handle_result: 'find-first' | 'find-last' | 'merge' | `find-where:${string}`,
      /** Mesmo formato do WorkflowFilterScopeFilter, mas os shortcodes @[campo] resolvem contra o resultado da busca */
      filter: WorkflowFilterScopeFilter
    }
  )[]
}
export interface WorkflowViewModeFilterScope {
  /**
   * String-conditional, com os hardcodes:
   * 
   * \@group_permission: Que usa o grupo de permissão do usuário como base \
   * \@actions_permissions: Que usa as ações que o usuário pode executar como base \
   * \@me: Id do usuário logado
   */
  condition?: string,
  filter?: Record<'$or', Array<WorkflowFilterScopeFilter>> | WorkflowFilterScopeFilter,
  search?: WorkflowFilterScopeSearchType,
  /**
   * Se for true, e a condição for verdadeira, interrompera a validação dos próximos filtros
   */
  break?: boolean
}
export interface ViewModeOrderBy{
  ref: string,
  orientation?: 'desc' | 'asc',
  /** Utilizado quando ViewMode é do tipo kanban ou table e deseja ter um tipo de ordenação diferente por etapa (coluna no kanban) */
  available_steps?: string[]
}
export interface WorkflowViewModeBaseSubOptions {
  autocomplete: {
    name: string,
    condition?: string,
    toFill: {
      slug: string,
      title: string,
    },
    filter_scope: WorkflowViewModeFilterScope[],
  }
}
export type HorizontalMenuItemType = (AvailableViewModesType | ({ extends: string, view_mode: 'extends', slug: string } & Partial<Omit<AvailableViewModesType, 'view_mode' | 'slug'>>));
export interface WorkflowViewModeBase {
  title: string,
  description?: string,
  icon?: AvailableIcons,
  slug: string,
  hidden?: boolean,
  /** Utilizado apenas nas outras opções do horizontal_menu quando ativas **/
  father_slug?: string,
  order_by?: ViewModeOrderBy | ViewModeOrderBy[],
  available_steps?: string[],
  horizontal_menu?: {
    current_title?: string,
    items: HorizontalMenuItemType[]
  }
  /** { 'ref-no-flow-data': 'título-visual' } */ 
  dynamic_order_by?: Record<string, string>,
  /** Group permission separado por virgula */
  permission?: string,
  /** 
   * Existem alguns valores pré-definidos que geram pesquisas mais complexas como:
   * - \@array-exists-and-gt-0: { "key": { $exists: true, $not: { $size: 0 } } }
   * - \@array-not-exists-or-eq-0: { $or: [{ "key": { $exists: false } }, { "key": { $size: 0 } }]}
   */
  filter?: Record<string, string>,
  /**
   * Escopo de visualização do usuário. \
   * Está funcionalidade delimita os dados que este usuário pode interagir
   */
  filter_scope?: WorkflowViewModeFilterScope[],
  sub_options?: WorkflowViewModeBaseSubOptions,
  /** Caso essa opção seja configurada, ele redefinirá o comportamento padrão de redirecionamento
   *  de steps. Ou seja, quando clicar em um flowData na tabela, em vez de abrir o step atual, ele abrirá
   *  para o definido abaixo, e o mesmo se aplica após o envio do submit, que ele sempre redirecionará o
   *  usuário para o step abaixo, a não ser se o target for um stateless_step
   */
  redirect_to_stateless_step?: string
  /**
   * Marca este item como a view padrão do `horizontal_menu` do pai: ao abrir o módulo
   * sem `view_mode`/`_hm` explícito na URL, o executor redireciona pra ele em vez de
   * cair na aba base. Opcional — sem nenhum item marcado, comportamento é o de sempre.
   */
  default_view?: boolean
}
export interface KanbanFlagType{
  condition: string,
  type: ThemeColorType,
  /** _id da etapa que é o id do mongo */
  availableSteps?: string[],
  /**
   * Um caracter que será mostrado na flag. Se usar o sufixo :number após uma variável, ao atingir \
   * números maiores que 9 a flag mostrará o simbolo de +.
   * 
   * Exemplo:
   * 
   * subtitle: '@[counter]:number'
   * 
   * counter = 1, mostrará 1 \
   * counter > 9, mostrará + 
   *
   */
  subtitle?: string,
  tooltip?: string
}
export interface WorkflowViewModeKanban extends WorkflowViewModeBase {
  view_mode: 'kanban',
  /** Conteúdo do card */
  resume: {
    /** Identificador no card */
    identifier?: string,
    identifier_mask?: 'date' | 'phone' | 'percent' | 'money' | 'cpf-cnpj',
    /** Não exibi o identificador no footer do card */
    not_view_identifier?: boolean,
    /** 
     * Se mostrará o avatar no card:
     * 
     * \@creator: Avatar do criador do registro \
     * \@owner: Avatar dos responsáveis pelo registro \
     * string: Referência do campo que armazena a imagem customizada do avatar 
     **/
    avatar?: "@creator" | "@owner" | string,
    content: (ConfigViewModeColumnsType & { 
      /** _id do step */
      available_steps?: string[],
      condition?: string
    })[],
    classNames?: Partial<{ wrapper: string, [key: string]: string }>
  },
  flags?: KanbanFlagType[],
  tasks_indicator?: { id: string, status: StepViewTasksType['status'] }[]
}
interface StaticBase{
  options: {
    _id: string,
    description: string,
    name: string,
    [key: string]: any
  }[]
}
interface DynamicBase{
  entity_id: string,
  relations: {
    _id: string,
    description: string,
    name: string,
    [key: string]: any
  }
}
export interface SemanticsOfDatasItem{
  filters: {
    /** Ver valores pré-definidos na tipagem WorkflowConfigFilterRefType */
    ref: WorkflowConfigFilterRefType | WorkflowConfigFilterRefType[],
    value: any,
    type: WorkflowConfigFilterType['type']
  }[],
  description: string,
  title: string,
}
export interface WorkflowViewModeGroup extends WorkflowViewModeBase {
  view_mode: 'group',
  /** Por qual campo será realizado o agrupamento */
  base: StaticBase | DynamicBase,
  /** Lógica de redirecionamento de rota */
  redirect_to: string,
  /** current_step_id dos steps para identificar a evolução do projeto como um todo */
  semantics_of_datas: {
    pending?: SemanticsOfDatasItem,
    in_progress: SemanticsOfDatasItem,
    blocked?: SemanticsOfDatasItem,
    cancelled?: SemanticsOfDatasItem,
    finished: SemanticsOfDatasItem,
  },
  /** Controle de status do grupo */
  control_status: {
    ref: string,
    theme_by_value: Record<string, ThemeColorType>
  },
}
interface BaseIndicators {
  name: string,
  description?: string, 
  group_by?: string,
  icon?: AvailableIcons,
  /** Indica se é uma contagem de itens. */
  count?: boolean,
}
export interface IBaseIndicatorsFlowDataIBaseQuery {
  ref: WorkflowConfigFilterRefType | WorkflowConfigFilterRefType[],
  value: any,
  type: WorkflowConfigFilterType['type']
}
export interface BaseIndicatorsFlowData extends BaseIndicators {
  ref: 'flow-data',
  query?: IBaseIndicatorsFlowDataIBaseQuery[],
}
interface BaseIndicatorsEntity extends BaseIndicators {
  ref: 'entity',
  entity_id: string,
}
type TotalCards = BaseIndicatorsFlowData | BaseIndicatorsEntity;
export interface IWorkflowViewModeResumeSemanticOfDatas {
  /** Nome do agrupamento */
  name: string,
  query: IBaseIndicatorsFlowDataIBaseQuery[]
}

interface IChartsRefFlowData {
  ref: 'flow-data',
  /** Título da seção */
  name: string,
  chart_type: 'bar' | 'donut',
  semantics_of_datas: (IWorkflowViewModeResumeSemanticOfDatas & { color: string })[],
}

interface IChartsRefEntity {
  ref: 'entity',
  /** Título da seção */
  name: string,
  /** É o id da entidade */
  entity_id: string,
  chart_type: 'bar' | 'donut',
  semantics_of_datas: (IWorkflowViewModeResumeSemanticOfDatas & {
    query: (IBaseIndicatorsFlowDataIBaseQuery & { 
      /** Suporte apenas para o tipo 'text' */
      type: 'text'
    })[],
    color: string
  })[],
}

export interface IVariations {
  name: string,
  /*
   * ID da etapa onde as colunas serão exibidas \
   * 
   * Não pode mencionar a mesma etapa em mais de uma variação
   */
  available_steps: string[],
  /** IDS das colunas que serão exibidas */
  columns: string[]
}
export interface IDynamicColumnsByStep {
  /*
   * Permissão para criar, editar e excluir as variações
   */
  permission: string,
  /*
   * Campos disponíveis para as variações
   */
  available_columns: ConfigViewModeColumnsType[],
  variations: IVariations[],
}

type Charts = IChartsRefFlowData | IChartsRefEntity;
export interface WorkflowViewModeResume extends WorkflowViewModeBase {
  view_mode: 'resume',
  /** Seção de cards totais\
   * \
   * Aparecem na parte superior da página.
   */
  total_cards: TotalCards[],
  /** Seção de cards com gráficos */
  charts: Charts[],
  /** Seção de listagem */
  list: Pick <WorkflowViewModeGroup, 'control_status'> & {
    name: string,
    redirect_to: string,
    ref: 'entity',
    entity_id: string,
    /** De-Para das keys do objeto */
    from_to_fields: {
      id: string,
      title: string
      date: string
      status: string
    },
    progress_helpers: {
      /** Key usada como identificação nos regitros */
      base_ref: string,
      /** Key que armazena a identificação */
      data_ref: string,
      /** Step final das tasks usado como base para calcular o progresso do projeto */
      finished_step: string,
    }
  }
}
export interface WorkflowViewModeTable extends WorkflowViewModeBase {
  view_mode: 'table',
  columns: ConfigViewModeColumnsType[],
  dynamic_columns_by_step?: IDynamicColumnsByStep
}
export interface WorkflowViewModeRedirect extends WorkflowViewModeBase {
  view_mode: 'redirect',
  to: string
}
export interface WorkflowViewModeDashboard extends WorkflowViewModeBase{
  view_mode: 'dashboard',
  modules: Array<WorkflowViewModeDashboardModule>
}
export interface WorkflowViewModeDashboardModule{
  key: string
  mode: 'card' | 'chart',
  /** Dados que irão gerar o gráfico ou renderizar os cards */
  datas: {
    values: any,
    /** false (default) */
    static?: boolean
  },
  /**
   * \<apontamento-de-elementos\>: \<classes-css\>
   * 
   * - container: se refere a primeira div do módulo
   * - card: caso o tipo seja card, essa classe lida com a primeira div de cada card
   * - header/body/footer: geralmente utilizado com o card para referênciar a primeira \
   * div das separações
   * - (header/body/footer).*: significa que todos os itens do primeiro nível dessa sessão \
   * receberá a classe
   */
  classNames?: Record<string, string>,
  global_fns?: Record<string, WorkflowViewModeDashboardGlobalFn>
  header: Array<WorkflowViewModeDashboardModuleBlock>,
  body: Array<WorkflowViewModeDashboardModuleBlock>,
  footer: Array<WorkflowViewModeDashboardModuleBlock>
}
export interface WorkflowViewModeDashboardGlobalFn{
  name: WorkflowViewModeDashboardFn['name'],
  foreach: { store: Array<WorkflowViewModeDashboardStore> }
  data?: { filter?: any, dynamic_filters?: boolean }
}
export interface WorkflowViewModeDashboardStoreBase{
  condition?: string,
  breakExec?: boolean,
}
export interface WorkflowViewModeDashboardStoreSingle extends WorkflowViewModeDashboardStoreBase{
  key: string,
  assign: 'counter' | 'cumulative' | 'overwrite' | 'merge',
  name?: string,
}
export interface WorkflowViewModeDashboardStoreGroup extends WorkflowViewModeDashboardStoreBase{
  assign: 'group'
  effects: (WorkflowViewModeDashboardStoreSingle | WorkflowViewModeDashboardStoreGroup)[]
}
export type WorkflowViewModeDashboardStore = WorkflowViewModeDashboardStoreSingle | WorkflowViewModeDashboardStoreGroup
export type ViewModeDashboardModuleFormattingType = 'money' | 'number' | 'point' | '@user.name';
export interface WorkflowViewModeDashboardModuleBase{
  key: string,
  
  /**
   * Valores com suporte a shortcodes, e dentro dos seguintes escopos:
   * 
   * - global: variáveis globais do módulo
   * - curr: valor atual retornado pela função
   * - item: item percorrendo o módulo
   */
  values: string[],
  /**
   * - point: Este formato é apenas para converter um valor RGB/Hexadecimal em uma bolinha(point)
   */
  formatting?: Record<number, ViewModeDashboardModuleFormattingType>,
  fn?: WorkflowViewModeDashboardFn
}
export interface WorkflowViewModeDashboardModuleChart extends WorkflowViewModeDashboardModuleBase{
  mode: 'pie-chart',
  /** Se não forem mencionadas cores suficientes, serão geradas automaticamente */
  colors: string[],
  chart_settings?: {
    format?: { 
      /** true (default) */
      yaxis?: boolean,
      /** true (default) */
      xaxis?: boolean
    },
    /** true (default) */
    legend?: boolean,
    /** false (default) */
    show_details?: boolean
  },
}
export interface WorkflowViewModeDashboardModuleGaugeBarRange{
  title?: string,
  subtitles?: string[],
  /** Index de inicio da barra de gauge dentro do values */
  start: number,
  /** Último index da barra de gauge dentro do values, se não mencionada fará até o item final */
  end?: number,
  /** Hexadecimal, se não for mencionado gerará as cores dinamicamente */
  colors?: string[]
}
export interface WorkflowViewModeDashboardModuleGaugeBar extends WorkflowViewModeDashboardModuleBase{
  mode: 'gauge-bar',
  /**
   * Range é utilizado para montar os itens que estarão formando uma barra de gauge, \
   * os itens que não tiverem dentro do range se comportarão como itens normais. \
   * E cada posição do array não pode ter index conflitantes para que os ranges não \
   * se sobreponham.
   */
  ranges: WorkflowViewModeDashboardModuleGaugeBarRange[]
}
export interface WorkflowViewModeDashboardModuleBasic extends WorkflowViewModeDashboardModuleBase{
  /**
   * - list-progress: No list-progress o último item é utilizado para gerar o progresso
   */
  mode: 'list-progress' | 'list' | 'box' | 'strong',
  
}

export type WorkflowViewModeDashboardModuleBlock = WorkflowViewModeDashboardModuleBasic | WorkflowViewModeDashboardModuleChart | WorkflowViewModeDashboardModuleGaugeBar;

export interface WorkflowViewModeDashboardFn{
  name: '@count-data-by-step' | '@count' | '@flow-datas' | '@static',
  value?: any,
  data?: { filter?: any, dynamic_filters?: boolean }
}

export type AvailableViewModesType = (
  WorkflowViewModeTable |
  WorkflowViewModeKanban |
  WorkflowViewModeDashboard |
  WorkflowViewModeGroup |
  WorkflowViewModeResume |
  WorkflowViewModeRedirect
);

export interface WorkflowAuthTemplateType {
  id: string,
  type: 'email' | 'message',
  params: Record<string, string>,
  matchs: Record<string, string>
}

export type WorkFlowTemplateKeyType = 'first_access' | 'forgot_password';

export interface WorkflowAuthType {
  origin?: string,
  props: {
    email: string,
    name: string,
    picture?: string,
    link?: string,
    template?: Record<WorkFlowTemplateKeyType, WorkflowAuthTemplateType[]>
  },
  body: Record<'__extends' | '__omit' | '__cumulative' | string, string | string[]>,
  /**
   * - [@link-auth]     Link para o primeiro login, e em seguida a definição da senha
   * - [@temp-token]    Enviar um token temporário por email/whatsapp
   * - [@temp-password] Enviar senha temporária por email/whatsapp
   * - [@manual]        Cria a senha no momento do cadastro
   */
  mode_start: '@link-auth' | '@temp-token' | '@first-password' | '@manual',
  notify: { email?: string, whatsapp?: string, sms?: string },
  routes: {
    get: Record<string, {
      body: Record<'__extends' | '__omit' | '__cumulative' | string, string | string[]>
    }>,
    post: Record<string, {
      scope?: string,
      body: Record<'__extends' | '__omit' | '__cumulative' | string, string | string[]>,
      mode: 'merge' | 'overwrite'
    }>,
  }
}
type AvailableTimeToNotify = 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18
export const availableTimeToNotify: AvailableTimeToNotify[] = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
export type AvailableHoursType = Partial<Record<0 | 1 | 2 | 3 | 4 | 5 | 6, [string, string]>>
export type WFConfigSlaVariationType = {
  condition: string,
  modifier: { value: number, mode: 'percent', label: string }
}
export interface WorkflowConfigSlasType {
  title: string,
  icon?: AvailableIcons,
  /** 
   * Horário aproximado de que os usuários serão notificados(min 8h | max 18h).
   * 
   * Default: 9h
   */
  time_to_notify?: AvailableTimeToNotify,
  notify?: WFConfigSlaNotifyType[],
  outher_fields?: WorkflowSlaOutherField[],
  active_aside_item?: string,
  permission?: string,
  /** Caso essa função seja habilitada o SLA das Etapas é controlado por um painel e não pelo template */
  editable_steps_sla?: boolean,
  filter_scope?: WorkflowViewModeFilterScope[],
  columns: ConfigViewModeColumnsType[],
  /**
   * Número negativo representando apartir de quantos dias \
   * antes do vencimento os itens devem aparecer no painel
   * 
   * Por padrão -1d
   */
  show_after_from?: number,
  /**
   * Horas válidas para o calculo de sla (válido apenas quando sla em horas)
   * 
   * - key: 0 - Domingo | ... | 6 - Sábado
   * - value: Era de inicio e fim de expediente. Exemplo ['08:00', '18:00']
   */
  available_hours?: AvailableHoursType,
  /** 
   * Configurar tabela de exceção de dias(como feriados, ou dias especiais \
   * com carga horária útil fora do padrão).
   * 
   * Para fazer essa configuração você deve ter uma entidade dinamica que \
   * possua no mínimo um campo data.
   */
  days_exception_settings?: {
    entity_key: string,
  },
  /** 
   * Configurar para exibir um outher field no lugar do stay caso o stay não esteja definido na etapa \
   * passe a key do outher_fields
   */
  replacement_stay?: string,
  variation_step_sla?: WFConfigSlaVariationType[],
  horizontal_menu?: {
    icon: AvailableIcons,
    title: string,
    to: string,
    active?: boolean
  }[],
  profile_hierarchy?: WorkflowSlaProfileHierarchy;
}
export interface WFConfigSlaNotifyType {
  subject: string,
  /**
   * Quem será notificado:
   *
   * - \@creator: Criador do registro 
   * - \@owners: Responsáveis pelo registro
   * - \@flow_auth: O usuário que represta o próprio registro
   * - \@flow_owner: Responsável pelo fluxo
   * - \@group_permission:n: Onde o [n] deve ser substituido pelo grupo \
   *   de permissão do qual deseja notificar todos participantes. Pode ser\
   *   utilizado virgula como separador para mencionar várias permissões
   * - string: Caminho para o endereço de notificação (email ou telefone) \
   *   Pode ser utilizado virgula como separador para indicar vários campos
   * 
   * Exceto no caso da string, que é inserido diretamente o endereço de notificação \
   * selecionando o meio de notificação automaticamente, os demais respeitarão as \
   * preferências do usuário notificado.
   */
  to: ('@creator' | '@owners' | '@flow_owner' | '@group_permission:n' | string)[],
  /**
   * Número de dias com base no calculo de SLA \
   * Alguns códigos podem ser agregados ao número, como:
   * 
   * - [>] Sinal de maior que, usado para maior ou igual
   *    > ( >0 : maior ou igual a 0 )
   * - [<] Sinal de menor que, usado para menor ou igual
   *    > ( <0 : menor ou igual a 0 )
   * - [\~] Usado para valores em um intervalo
   *    > ( 1~5 : maior ou igual a 1 e menor ou igual a 5 )
   * - [^] Usando para descrever uma progressão aritmética
   *    > ( 0^2 : dessa forma irá pegar apenas números pares)
   */
  when: string,
  /** Se não for especificado será aplicado a todas etapas */
  available_steps?: string[],
  props: {
    id: string,
    description: string,
    show_sla?: boolean
  },
  /**
   * Com suporte a shortcode \@[variable] para injetar valores dinâmicos
   * 
   * Valores disponíveis:
   * - wf.title = Titulo do fluxo
   */
  content: string
}
export interface WorkflowWebhookInfoType {
  type: 'RDStation Marketing' | 'ISAC',
  name: string,
  relations?: Record<string, any> | undefined;
  /**
   * Se [type] === 'ISAC' as props devem ser:
   * - url (string | required)
   * - ref (string | opcional) A ref é um identificador de referência do registro
   */          
  props?: any,
  auth?: AuthPublicRouteType,
  effects?: {
    /** Efeito considerado apenas em caso de (sucesso, erro ou sempre respectivamente) */
    only: 'success' | 'error' | 'always',
    condition?: string,
    /** Valores que serão atualizados no flowData */
    append_values: Record<string, any>
    /** Interromper os efeitos colaterais assim que o primeiro der match no condition */
    breakExec?: boolean
  }[]
}
export type WorkflowWebhookType = Record<string, WorkflowWebhookInfoType>
export interface PublicViewFlowDataType {
  mode: 'flow-data',
  available_steps: string[],
  ignore_flow_data_id?: boolean,
  restrictions?: {
    /** STRC para validar se o flow_data pode ou não ser acessado */
    condition: string,
    /** Mensagem de erro caso a condição seja verdadeira */
    message: string
  }[],
  protected?: {
    fields: Record<string, StepItemType>,
    title: string,
    description?: string,
    buttonText?: string
  },
  /** Parametros da url que ficarão disponível no observers */
  observable_params?: Record<string, {
    label?: string,
    /** No caso do select é obrigatório informar o options*/
    type: 'text' | 'select',
    options?: string[],
    required: boolean
  }>
}
export interface WorkflowMenuShortcut{
  id: string,
  /**
   * O **to** pode ser uma url externa ou um shortcode
   * referência uma url do hub ou do isac.
   * 
   * \@hub:nome-da-rota(param) para acessar alguma rota do hub \
   * \@isac:nome-da-rota(param1,param2) para acessar alguma rota do isac
   * 
   * O valor entre parentes é usado para passar 1 ou mais parametros para a rota
   */
  to?: string,
  target?: '_blank' | '_self',
  fn?: WFActionFnCallSingleEntity,
  /** Icones disponíveis na página de icones */
  icon?: AvailableIcons,
  title: string,
  action_permission?: string,
  extends?: {
    of: 'flow_entities',
    flow_id: string,
    /**
     * - groupped: O conteúdo extendido ficará dentro de uma única opção
     * - destructuring: O conteúdo extendido gerará várias opções
     */
    mode: 'groupped' | 'destructuring'
  }
}
export interface PublicRouteGet{
  /**
   * Por padrão a rota publica sempre fará uma requisição em [flow-datas], \
   * mas esse comportamento pode ser alterado definindo este campo como [steps] \
   * ou [me], porém os demais modos as funções de pesquisa, filtro e formatação \
   * do body são limitadas.
   * 
   * O modo [me] só é valido caso auth seja preenchido com o tipo [\@network-flow-auth], \
   * e neste caso, retornará o usuario autenticado.
   * 
   * Existe o tipo [count-flow-datas], que ira retorna o total de registro com base no \
   * filtro realizado. Este tipo não tem suporte a prop [body] e [order_by]
   */
  request?: 'flow-datas' | 'steps' | 'me' | 'count-flow-datas' | 'users' | 'notes' | 'flow-entities',
  auth?: AuthPublicRouteType,
  /**
   * Query Params disponíveis para pesquisa.
   * 
   * Record< [query-param] , [path-no-flow-data] >
   * 
   * Palavras reservadas: take, skip
   * 
   * Toda a pesquisa será feita por comparação absoluta, a menos \
   * que o valor inicie com ~. Ex:
   * 
   * ```
   * { id: '~path.id' }
   * ```
   *
   * Desse jeito fará a pesquisa parcial case insensitive.
   *  
   * Também é possível fazer pesquisar por range, para utilizar basta \
   * iniciar o valor com <>, e dessa forma, você precisará de dois query \
   * params para representar esse campo, um contendo o prefixo *start_* e \
   * outro *end_*. Ex:
   * 
   * ```
   * { date: '<>path.date' }
   * 
   * <url>?start_date=...&end_date=...
   * ```
   * 
   * Para negar um único valor, use !. Ex:
   * 
   * ```
   * { status: '!data.status' }
   * 
   * <url>?status=active  // Retorna todos EXCETO 'active'
   * ```
   * 
   * Para excluir múltiplos valores (not in), use ![]. Ex:
   * 
   * ```
   * { status: '![]data.status' }
   * 
   * <url>?status=cancelled,rejected  // Retorna todos EXCETO 'cancelled' e 'rejected'
   * ```
   * 
   * Os valores podem ser passados separados por vírgula ou como array.
   */
  available_query_params?: Record<string, string>,
  required_params?: string[],
  order_by?: Record<string, 'desc' | 'asc'>,
  filter_scope?: WorkflowViewModeFilterScope[],
  /** Se não for informado trará o flow_data.data completo */
  body?: Record<'__extends' | '__omit' | '__cumulative' | string, string | string[]>,
  format?: Record<string, ReportAnalyticsFormatAndOrTranslate>,
  /** É obrigatorio se for flow-entities */
  entity_key?: string
}
export interface PublicRoutePost {
  auth?: AuthPublicRouteType,
  /** Escopo de alteração dentro do objeto flow_data.data */
  scope?: string,
  /** Se não for informado trará o flow_data.data completo */
  body?: Record<'__extends' | '__omit' | '__cumulative' | string, string | string[]>,
  /** 
   * É utilizado apenas quando a requisição inclui find.
   * 
   * - [merge] Mascla os dados com o do registro encontrado (interfere apenas flowData.data)
   * - [overwrite] Sobrescreve os dados do registro encontrado (interfere apenas flowData.data)
   * - [process] Realiza alguma ação interna configurado em rules
   */
  mode?: 'merge' | 'overwrite' | 'process',
  /** Se for true, desabilita a funcionalidade find */
  only_creation?: boolean,
  schema?: Record<string, FlowEntitySubSchema | FlowEntitySchemaInfo>,
  rule?: {
    available_steps?: string[],
    append_value?: Record<string, any>,
    required_find?: string[],
    is_unique?: boolean
  },
  effects?: {
    /** Efeito considerado apenas em caso de (sucesso, erro ou sempre respectivamente) */
    only: 'success' | 'error' | 'always',
    condition?: string,
    /** Valores que serão atualizados no flowData */
    append_values: Record<string, any>
    /** Interromper os efeitos colaterais assim que o primeiro der match no condition */
    breakExec?: boolean,
    trigger?: {
      condition?: string,
      ref: string
    }
  }[],
  use_observer?: boolean
}
export interface WorkflowSlaProfileHierarchy {
  relations: Array<{
    manager_profile: string;
    subordinate_profiles: string[];
  }>;
}
export interface WorkflowConfigExceptionView{
  slug: string,
  title: string,
  permission?: string,
  icon?: AvailableIcons,
  subpage_of_flow_data?: {
    identifier: string,
    view_mode?: { condition?: string, slug: string }[],
    is_public?: boolean,
  },
  whithout_flow_data?: boolean,
  /**
   * Quando a opção is_dashboard está marcada, irá fazer uma request na base de \
   * dashboards para verificar se tem permissão personalizada configurada nela.
   */
  is_dashboard?: boolean,
  is_isac_assistant?: boolean,
  data?: any
}
export interface WorkflowConfigVisualManagement {
  title: string,
  ref: string,
  values: string[],
  translate?: Record<string, string>
}
export interface ViewModeBadge{
  slug: string,
  sub_option?: string,
  amount: number,
  tooltip?: string
}
export interface WorkflowConfigBadge{
  condition?: string,
  type: 'flow' | 'view-mode',
  keep_filter_scope?: boolean,
  query: Record<string, any>,
  tooltip?: {
    single: string,
    plural: string
  }
}
export interface WorkflowConfigType {
  actions?: WorkflowConfigActionsType[],
  view_modes?: AvailableViewModesType[],
  badges?: WorkflowConfigBadge[],
  exception_views?: WorkflowConfigExceptionView[],
  /**
   * A chave é o slug dos view_modes ou "painel-sla" para a tela de sla
   */
  filters?: Record<string, WorkflowConfigFilterType[]>,
  open_dialog?: WorkflowConfigOpenDialogType,
  permissions?: ConfigPermissionType,
  menu?: {
    /**
     * Usa a sidebar do fluxo informado (mesmos itens e ordem). \
     * A ordenation deste fluxo passa a definir só a tela inicial.
     */
    extends?: WorkflowConfigExtendsType,
    /**
     * Id de todas as configurações que podem gerar botões para acesso no menu. \
     * Abaixo terá um exemplo do prefixo de uma view, entidade, entre outros:
     * 
     * - view:      view-mode--vm-slug
     * - entity:    entity--en-id
     * - shortcut:  shortcut--id
     * - exception: exception--id
     */
    ordenation?: string[],
    shortcuts?: WorkflowMenuShortcut[]
    groups?: Partial<Record<'flow_entities' | 'exception_views' | 'shortcuts' | 'outhers', WorkflowConfigMenuGroupType | Array<WorkflowConfigMenuGroupType>>>
  },
  triggers?: WorkflowTriggerType[],
  ivrim_notes?: WorkflowIvrimNotes,
  webhooks?: WorkflowWebhookType,
  notifications?: WorkflowConfigNotificationType[],
  integrations?: WorkflowConfigIntegrationsType,
  calendar?: {
    /**
     * @default: client
     */
    by: 'client' | 'user',
  },
  services?: {
    auth?: WorkflowAuthType,
    autocomplete?: WorkflowConfigAutocomplete[],
    observers?: {
      onCreate?: WorkflowConfigObserverFnType[],
      onUpdate?: WorkflowConfigObserverFnType[],
      onDelete?: WorkflowConfigObserverFnType[],
      onChangeOwner?: WorkflowConfigObserverFnType[],
      /** Tem acesso a variável _taks_id contendo o id da task alterada */
      onChangeTask?: WorkflowConfigObserverFnType[],
      /** Tem acesso a variável _taks_id contendo o id da task excluída */
      onDeleteTask?: WorkflowConfigObserverFnType[]
    },
    publicRoutes?: {
      get?: Record<string, PublicRouteGet>,
      post?: Record<string, PublicRoutePost>,
      /**
       * Visualizações públicas são páginas abertas,
       * que podem ser montadas com base em stateless-step,
       * ou flow-entities
       * 
       * O mode definirá o escopo de interação do usuário convidado:
       * 
       * - flow-data: Irá interagir com apenas um registro
       * - (feature) flow-entity: Irá interagir com uma entidade dinâmica especifica
       * - (feature) flow: Irá interagir com todos(ou apenas parte) registros do fluxo
       */
      view?: Record<string, PublicViewFlowDataType | {
        mode: 'flow-entity' | 'flow'
      }>
    },
    calendar?: {
      filter_scope?: {
        /** String Condition baseada no usuário solicitante da request */
        condition?: string,
        /**
         * - [protected] Pode ver todos os eventos da empresa
         * - [private] Pode ver apenas os eventos que é guest
         * - [public] Pode ver apenas os eventos públicos
         */
        access_modifier?: "protected" | "private" | "public",
        filter?: Record<string, string> | Record<string, {
          type: WorkflowConfigFilterType['type'],
          value: any
        }>,
        /** Interromper assim que a condition for true */
        break?: boolean,
      }[]
    },
    queueables?: {
      exception: string
      accepts_public_access?: boolean
    }[]
  },
  schema?: Record<string, FlowEntitySchemaInfo>,
  slas?: WorkflowConfigSlasType,
  /** { [fn-exception]: rule } */
  fn_exceptions?: Record<string, {
    auth?: AuthPublicRouteType,
  }>
  routines?: WorkflowRoutinesType,
  owner?: {
    id?: string
    name: string,
    cnpj: string,
    email: string,
    whatsapp: string
  },
  rules?: WorkflowConfigRulesType[],
  flow_alerts?: WorkflowConfigFlowAlert[],
  activity_panel?: WorkflowConfigActivePanel[],
  /** 
   * Faz o retorno do getFlowDatas por chunk de steps
   */
  get_stream?: boolean,
  visual_management?: {
    permission?: string,
    fields: WorkflowConfigVisualManagement[]
  },
  /**
   * Essa funcionalidade serve para auxiliar no mapeamento das variáveis do fluxo.
   */
  mapping?: Record<string, {
    name: string,
    type: MappingTypes,
  }>
}
export type MappingTypes = 'text' | 'email' | 'money' | 'number' | 'phone' | 'date' | 'string[]' | 'any' | { url: 'string', id: 'string', name: 'string' } | [{ url: 'string', id: 'string', name: 'string' }]
export const availableMappingTypes = {
  'text': 'Texto',
  'email': 'Email',
  'money': 'Moeda',
  'number': 'Número',
  'phone': 'Telefone',
  'date': 'Data',
  '{"url":"string","id":"string","name":"string"}': 'Arquivo',
  'string[]': 'Lista de Texto',
  '[{"url":"string","id":"string","name":"string"}]': 'Lista de Arquivos',
  'any': 'Qualquer Tipo',
}
export interface WorkflowConfigFlowAlert{
  key: string,
  title: string,
  subtitle?: string,
  render?: string,
  /** Se o valor for string se refere a uma strc, caso o contrário será considerado valor default */
  status: Partial<Record<(
    'danger' | 'warning' | 'success' | 'info'  | 'light'
  ), string | true>>,
  fn?: WorkflowConfigFlowAlertFn,
  fn_real_time_modal?: WorkflowConfigFlowAlertFn,
  tooltip?: {
    condition?: string,
    /** 
     * Possui suporte a shortcodes e é possível usar máscara de formatação de data usando ':'. Exemplo:
     * 
     * `@[created_at:date]`
     */
    content: string
  }[],
  body: WorkflowConfigFlowAlertItem[],
  transitions?: {
    /**
     * strc, com os valores antigos dentro da prop old, e os valores novos na prop new. Exemplo da \
     * transição de status de true para false:
     * 
     * `$old.status;#eq;*true;&and;$new.status;#eq;*false`
     */
    condition: string,
    toast?: {
      type: 'success' | 'error' | 'warning' | 'info',
      content: string
    },
    effects?: Partial<Record<AvailableTriggerEffects, boolean | {
      /** Condition baseado apenas no novo registro */
      condition: string,
      [key: string]: any
    }>>,
  }[],
  /** 
   * E verificado se alguma diferença na propriedade informada, se sim e dispardo um evento de atualização
   * E esperado um array de ids no old e no new
   * SUPORTE APENAS PARA FLOW-DATA
   */
  updates_ids?: {
    path: string
  },
}
export interface WorkflowConfigMenuGroupType{
  title: string,
  icon?: AvailableIcons,
  additionals?: string[],
  /** É obrigatório informar o only caso seja outhers */
  only?: string[],
  exclude?: string[]
}
interface WorkflowConfigFlowAlertFnBase{
  listening?: { condition: string },
  /** Essa funcionalidade faz com que seja feitas requisições mais espados quando o modo está inativo */
  stand_by?: boolean
}
export interface WorkflowConfigFlowAlertFnFlowEntity extends WorkflowConfigFlowAlertFnBase{
  request: 'flow-entity',
  data: {
    entity_key: string,
    query?: {
      ref: WorkflowConfigFilterRefType | WorkflowConfigFilterRefType[],
      type: WorkflowConfigFilterType['type'],
      value: any
    }[]
  }
}
export interface WorkflowConfigFlowAlertFnGenericSingleton extends WorkflowConfigFlowAlertFnBase{
  request: 'generic-singleton',
  data: { ref: string }
}
type SimpleFilter = {
  ref: WorkflowConfigFilterRefType | WorkflowConfigFilterRefType[];
  value: any;
  type: WorkflowConfigFilterType['type'];
  without_accentuation?: boolean;
  group?: 'and' | 'or';      // quando esse filtro é filho de um grupo
};
type GroupFilter = {
  group?: 'and' | 'or';
  filters: (SimpleFilter | GroupFilter)[];
};

interface Pagination {
  page: number,
  limit: number
}
export type QueryFilter = SimpleFilter | GroupFilter;
export interface FlowDataRequestFilter{
  view_mode?: string,
  excludeIds: string[],
  dynamicOrderBy?: Record<string, 'asc' | 'desc'>
  include?: { key: string, value: string },
  subOption?: {
    title: string,
    slug: string,
    [key: string]: any
  },
  query?: QueryFilter[],
  pagination?: Pagination
}
interface FlowDataRequestFilterWithoutViewMode extends Omit<FlowDataRequestFilter, 'view_mode'>{
  projection: Record<string, 1 | 0>,
}
export interface WorkflowConfigFlowAlertFnFlowData extends WorkflowConfigFlowAlertFnBase{
  request: 'flow-datas',
  data: {
    filter: FlowDataRequestFilterWithoutViewMode
  }
}
export type WorkflowConfigFlowAlertFn = WorkflowConfigFlowAlertFnFlowEntity | WorkflowConfigFlowAlertFnGenericSingleton | WorkflowConfigFlowAlertFnFlowData;
export interface WorkflowConfigFlowAlertItem{
  /**
   * - indicator: são icones com tooltip para demonstrar estados como progresso/finalizado/falha. \
   * Para utilizá-lo é necessário parametrizar a propriedade states, e caso queira utilizar o tooltip \
   * configurar a propriedade tooltip informando a referência do valor, com o valor atual sendo \
   * referênciado como this.
   */
  type: 'div' | 'strong' | 'span' | 'indicator',
  condition?: string,
  className?: string,
  /**
   * Quando essa propriedade esta ativa, ao invés de olhar para o data, gerado pela FN \
   * olha para o valor gerado pela fn_real_time_modal.
   */
  real_time?: boolean,
  /** 
   * Quando valor não estático(static) é possível passar máscara de formatação de data usando ':'. Exemplo:
   * 
   * `updated_at:date`
   */
  value?: string,
  static?: boolean,
  /** Válido apenas, quando type = 'div' */
  items?: WorkflowConfigFlowAlertItem[]
  /** Válido apenas quando type = 'indicator', com o valor sendo a referência da string, com o valor atual sendo this */
  tooltip?: string,
  /** Válido apenas quando type = 'indicator', com o valor para cada estado sendo um strc, com o valor atual sendo this */
  states?: {
    loading?: string,
    success?: string,
    fail?: string,
  }
}

type WFIntegrationKeys = 'email' | 'whatsapp' | 'sms' | 'chatbot' | 'omie' | 'rds_marketing' | 'outhers';

export type WFIntegrationProviderType = 'GPT' | 'Gemini';

export type WFIntegrationModelGoogleType = 
  'Gemini 2.0 Flash'    | 'Gemini 2.0 Flash-Lite' | 'Gemini 2.0 Pro Experimental' | 'Gemini 1.5 Flash' | 
  'Gemini 1.5 Flash-8B' | 'Gemini 1.5 Pro'        | 'Gemini Embedding'            | 'Imagen 3'
;
export type WFIntegrationModelGPTType = 'GPT-4o mini';
export const availableIAModels = [
  'Gemini 2.0 Flash',
  'Gemini 2.0 Flash-Lite',
  'Gemini 2.0 Pro Experimental',
  'Gemini 1.5 Flash',
  'Gemini 1.5 Flash-8B',
  'Gemini 1.5 Pro',
  'Gemini Embedding',
  'Imagen 3',
  'GPT-4o mini'
];
export interface WFIntegrationIAProvider {
  /** Qual é o provedor da IA */
  provider: WFIntegrationProviderType,
  /**
   * Modelo da IA.\
   * \
   * Exemplo: Gemini 1.5 Flash.\
   * Conforme a lista que aparece no link: https://bit.ly/4ioEEbg
   */
  model: WFIntegrationModelGoogleType | WFIntegrationModelGPTType,
  /** Token de acesso da IA */
  token: string
}

export interface WorkflowConfigIntegrationsType {
  email?: {
    emailFrom: string,
    host?: string,
    port?: number,
    service?: string,
    auth?: { user: string, pass: string }
  },
  whatsapp?: { number: string, token: string },
  sms?: any,
  chatbot?: WorkflowConfigIntegrationsChatbot,
  omie?: {
    secret_key: string,
    public_key: string
  },
  rds_marketing?: {
    client_id: string,
    client_secret: string,
    refresh_token?: string,
    access_token?: string,
    expires_in?: number
  },
  n8n?: { base_url: string; token?: string },
  /** Assinatura digital de contratos */
  clicksign?: {
    access_token: string,
    /** Secret HMAC gerado pelo ClickSign ao cadastrar o webhook, usado pra validar a origem das chamadas */
    webhook_secret?: string,
    /** Quando `true` usa `sandbox.clicksign.com`, senão `app.clicksign.com` (produção) */
    sandbox?: boolean,
    /** Quando `false` a integração fica desligada */
    active?: boolean,
  },
  outhers?: {
    key: string,
    name: string,
    status: boolean,
    data: any
  }[],
  /**
   * Provedores de IA
   */
  ias?: WFIntegrationIAProvider
}
export type WorkflowConfigIntegrationsChatbotBalanceType = WorkflowConfigIntegrationsChatbot & {
  /** Herdar propriedades do chatbot pai */
  extends?: (
    'delay_after_contact_creation' | 
    'loadContactData' | 
    'observers' | 
    'attempt_limit' |
    'limit_of_contacts_by_day' |
    'control_errors'
  )[],
  /**
   * Personalizar mensagem para quando um usuário entrar em contato com o chatbot incorreto(estando associado a outro). \
   * Mensagem padrão: "Você já está conversando com outro número da nossa empresa, continue a conversa por aquele canal"
   **/
  balance_conflit_message?: string
}
export interface WorkflowConfigIntegrationsChatbot{
  /** Obrigatório caso utilize balanceamento */
  key?: string,
  delay_after_contact_creation?: boolean,
  /** Token do Mensagex, se não for informado utilizará o token do hub */
  token?: string,
  /**
   * Templates para iniciar uma interação ativa com o usuário, que ainda não interagiu no período de 24h. \
   * Caso não informe aqui, só poderá ser disparadas interações ativas caso o usuário já esteja com uma \
   * interação em andamento, iniciada de forma passiva, ou se o flowMessage tiver um id de template vinculado
   */
  template_to_start_interaction?: Array<{
    condition?: string,
    template_id: string
  }>
  /**
   * Como carrega os dados do contato, caso não exista. Geralmente é usado quando a interação é iniciada de \
   * forma passiva, e o contactData é vazio.
   */
  loadContactData?: {
    mode: 'flow-entity',
    entity_key: string,
    /** Possui acesso as variáveis contact_id e contact_number */
    query: any,
    /**
     * ``` { 'key que receberá atribuição': 'key na resposta da pesquisa' } ```
     * 
     * É obrigatório adicionar a key fullname, ou firstName e lastName, para que possa
     * ser criado o contato caso seja um contato novo.
     */
    parse: { firstName: string, lastName: string, [key: string]: string } | { fullname: string, [key: string]: string }
    /** Mensagem de erro caso os dados não possam ser carregados */
    error_message: string
  },
  /** 
   * Informações customizadas que devem ser sincronizadas com o contato do mensagex \
   * ``` { 'mensagex-field-id': 'flow-message-contact.contact_data-ref' } ```
  */
  custom_contact_data?: Record<string, string>,
  /** Listas de contato */
  lists: Array<{ id: number, name: string }>,
  observers?: Array<{
    /** 
     * Tipo de recebimento que deseja observar
     * - message: É uma mensagem recebida
     * - sent: Confirmação de enviada
     * - received: Confirmação de recebimento
     * - viewed:  Confirmação de visualização
     * - error: Erro de mensagem \
     *   Quando está nesse modelo, alguns valores serão injetados nos parametros. Caso não haja entidade \
     *   de controle de erros terá apenas 'default_message', mas se tiver a entidade de controle de erros \
     *   terá os seguintes campos:
     * ```
     *  {
     *    default_message: 'Mensagem de erro tratada(mascarada caso configurado)'
     *    raw_default_message: 'Mensagem real'
     *    error_status: 'Status correspondente'
     *  }
     * ```
     */
    on: 'message' | 'sent' | 'received' | 'viewed' | 'error',
  } & Omit<FlowMessageFnCallTrigger, 'execute'>>,
  /** Limite de Retentativa de Envio */
  /** Limite de contatos para balancear, por dia */
  limit_of_contacts_by_day?: number,
  balance?: WorkflowConfigIntegrationsChatbotBalanceType[],
  attempt_limit?: number,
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
    entity_id: string,
  }
}

export type AuthPublicRouteType = AuthPublicRouteSimpleToken | AuthPublicRouteNetworkFlowAuth | AuthIntegrationRoute;
export interface AuthPublicRouteSimpleToken {
  /** Token criptografado e armazenado no FlowEntity */
  mode: "@simple-token",
  entity_key: string,
  props: {
    /** path do token dentro da entidade dinâmica */
    token: string
  }
}
export interface AuthPublicRouteNetworkFlowAuth {
  /** Usará o token do flowAuth de outro workflow */
  mode: "@network-flow-auth",
  flow_network_id: string,
  props: {
    /** path do id do flowAuth, dentro do wf atual */
    external_id: string
  }
}

export interface AuthIntegrationRoute {
  mode: '@integration',
  type: WFIntegrationKeys,
  outher_key?: string,
  auth_mode: 'token',
  props: {
    token: string
  }
}
export interface WorkflowSlaOutherField extends Omit<StepSlaType, 'stay'> {
  /** Caminho dentro do flowData.data para o campo de data que gerencia esse SLA */
  key: string,
  /** Obrigatório colocar ele caso o mode seja "stay" */
  identifier?: string,
  title: string,
  /**
   * Se não colocar nenhum valor, o "expiration" será usado como default.
   */
  mode?: 'expiration' | 'stay',
  /** Tempo esperado de permanência em uma etapa. */
  stay?: number,
  validity?: {
    available_steps?: string[],
    condition?: string,
    restriction?: string,
    /** Utilizado no backend para complementar a query. */
    query?: Record<string, any>
  }
}
export type WFCActionRenderIn = 'top' | 'filter-bar' | 'slide-over' | 'footer-slide-over'
export interface WFCActionFnCallStep {
  type: 'call-step',
  target: string
  append_values?: Record<string, {
    value: any
  }>
}
export interface WFCActionFnUpdateSelected {
  type: 'update-selected',
  /**
   * O que fazer quando atualizar:
   * - update (default): Apenas atualizar
   * - update-and-open: Atualiza e abre o último atualizado
   * - update-and-remove: Atualiza e remove da tabela e do excludeIds 
   */
  effect?: 'update' | 'update-and-open' | 'update-and-remove',
  restrictions?: {
    condition: string,
    title: string
  }[],
  append_values?: Record<string, any>,
  trigger_actions?: {
    step_id: string,
    action_key: string
  }[]
  /**
   * Disparar eventos do observer.\
   * Para referenciar observador é necessário adicionar a ref no observer.
   */
  trigger_observers?: {
    ref: string,
    condition?: string,
  }[],
  /** Se estiver true, disparo o handleNotifications após a atualização */
  trigger_notifications?: boolean,
  confirm?: StepActionConfirmType,
  /**
   * O que fazer em confirmação múltipla:
   * - individual-confirmation (default): Cada um terá sua confirmação separadamente 
   * - one-confirm-all: Ao confirmar a primeira, infere que todas as demais serão confirmadas
   */
  confirm_mode?: 'individual-confirmation' | 'one-confirm-all',
}
export interface UpdateMainAndSelectedAppendValues{
  origin: 'static' | 'main' | 'selecteds',
  value: any
}
export interface WFCActionFnUpdateMainAndSelected {
  type: 'update-main-and-selecteds',
  /**
   * O que fazer quando atualizar:
   * - update (default): Apenas atualizar
   * - update-and-open: Atualiza e abre o principal
   */
  effect?: 'update' | 'update-and-open',
  confirm?: StepActionConfirmType,
  append_values: {
    main?: Record<string, UpdateMainAndSelectedAppendValues>,
    selecteds: Record<string, UpdateMainAndSelectedAppendValues>
  },
  /** Condicionais para decidir quais itens podem ser selecionados */
  selectables?: string[]
}
export interface WFActionFnCallTrigger {
  type: 'call-trigger',
  target: string,
  /** (default) json */
  response_mode?: 'json' | 'xlsx' | 'csv',
  /** Válido apenas quando response_mode = 'xlsx' | 'csv' */
  export_file_name?: string,
  /** false (default) */
  id_is_required?: boolean,
  /** Este confirm não tem suporte a inserção de dados */
  confirm?: StepActionConfirmType,
  append_values?: Record<string, any>,
  restrictions?: {
    condition: string,
    message: string
  }[],
  /**
   * - trigger-flow-alert: é obrigatório informar a key do flow-alert e action \
   * que deve ser 'start' (para inicar o listening de um flow-alert) ou 'open' \
   * (para abrir o modal de um flow-alert).
   */
  effects?: Partial<Record<AvailableTriggerEffects, boolean | {
    condition?: string,
    [key: string]: any
  }>>,
  prevent_close_current?: boolean
}
export interface WFActionFnCallSingleEntity {
  type: 'call-single-entity',
  target: string,
}
export interface WFActionFnRedirect {
  type: 'redirect',
  to: string,
  target?: '_blank'
}
export interface WFActionFnDownloadFiles {
  type: 'download-files',
  /** Nome que salvará o arquivo */
  identify: string,
  paths: string[],
  fake_files?: {
    name: string,
    content: {
      id: string,
      title: string,
      mask?: StepItemAttrMaskType,
    }[]
  }[],
  confirm?: StepActionConfirmType,
  /**
   * O que fazer em confirmação múltipla:
   * - individual-confirmation (default): Cada um terá sua confirmação separadamente 
   * - one-confirm-all: Ao confirmar a primeira, infere que todas as demais serão confirmadas
   */
  confirm_mode?: 'individual-confirmation' | 'one-confirm-all',
}
export interface WFActionFnCallReport {
  type: 'call-report',
  target: string,
  /** Parâmetros para realiar o auto download */
  parameters?: Record<string, any>
}
export interface WFActionExportInDynamicSchema{
  type: 'call-export-in-dynamic-schema',
  /**
   * Referência do campo dentro do flow-data que contém o id \
   * do schema selecionado
   */
  entity_data_ref: string,
  /**
   * Referência do campo dentro do flow-data que contém o item na versão de quando foi criado \
   */
  version_data_ref?: string,
  /** key da entidade que armazena os modelos */
  entity_key: string,
  /** Propriedades utilizadas para gerar as linhas do excel*/
  cumulative: string[],
  /**
   * Caso o flow-data não tenha modelo selecionado ele utilizará o \
   * formato do report abaixo para gerar a exportação
   */
  default_report_id: string,
  title: string
}
export interface IActionDataSegmentation {
  // ignore_form?(boolean): Faz com que a ação multipla lide somente com os botões de ação, enviando as informações de formulário pré-definidas, caso existam
  ignore_form?: boolean,
  // group_by_step_only?(boolean): Quando true, agrupa todos os registros da etapa em um único lote
  group_by_step_only?: boolean,
  // available_steps?(string[] : _ids): Faz com que a ação seja válida apenas para as etapas selecionadas
  available_steps: string[],
  // only_action_keys?(string[] : action.key): Quando definido, restringe a ação múltipla a mostrar apenas os botões da etapa cujo key está nessa lista
  only_action_keys?: string[],
}
export interface IActionDataMultipleAction {
  segmentations: IActionDataSegmentation[],
}
export interface IActionDataDeleteDatasNetworkType {
  /** Caminho no documento atual onde está(ão) o(s) ID(s) relacionado(s) */
  path: string;
  canDelete?: boolean;
  isFinded?: boolean;
  mode: 'flow_datas' | 'flow_entity_datas';
  entity_key?: string;
  /**
   * Referências que devem ser seguidas a partir do workflow destino.
   * Aqui a tipagem é recursiva: cada nó pode ter seus próprios filhos.
   */
  networks?: IActionDataDeleteDatasNetworkType[];
}

// Tipo principal: uma lista de referências que serão usadas a partir de um workflow inicial
export type IActionDataDeleteDatasNetwork = {
  networks: IActionDataDeleteDatasNetworkType[];
}
export interface WorkflowConfigActionsType {
  icon?: 'new' | 'delete' | AvailableIcons, /* [obsoletos]: | 'update' | 'alarm' | 'search' | 'models' */
  /** Os ids pré-definidos possuem funções e comportamentos pré-definidos
   * 
   * start-flow: 
   *  - Chama a execução da primeira etapa do fluxo
   *  - É renderizado no topo da página
   * 
   * delete-datas:
   *  - Excluí multiplos flow_datas
   *  - É renderizado na barra de filtro ao lado do filtro de etapas
   *  - Possui renderização condicional, aparecendo somente quando existe items selecionados
   * 
   * multiple-action: 
   *  - Chama a função de ação multipla.
   */
  id: 'start-flow' | 'delete-datas' | 'multiple-action' | string, /*[obsoletos]: | 'list-datas' | 'alarm' | 'search' | 'models' */
  alt: string,
  /**
   * Pode ser usada uma permissão existente em [wf.config.permissions.actions] \
   * ou pode ser utilizados shortcodes como:
   * - [\@data_owners]: Quando apenas os responsáveis pelo registro podem \
   * executar a ação
   */
  action_permission?: string,
  available_view_modes?: string[],
  render?: {
    in: WFCActionRenderIn,
    /** Quando renderizado no footer-slide-over, tem acesso a prop is_stateless */
    condition?: string,
    /** Tipo do botão, quando in = 'footer-slide-over' */
    theme?: 'warning' | 'info' | 'danger' | 'success' | 'primary' | 'light'
  },
  /**
   * As funções do tipo WFCActionFnUpdateSelected, WFActionFnDownloadFiles e \
   * com id delete-datas, são do modo selectable (ou seja, dependem de um item \
   * selecionado, e geralmente ficam no filter-bar)
   * 
   * As demais são funções globais, que são geralmente localizadas no topo.
   * 
   * A função WFCActionFnUpdateMainAndSelected necessita ser chamada por um item(exemplo no slide-over) \
   * e depois ser complementada com a seleção de N itens.
   */
  fn?: WFCActionFnCallStep | WFCActionFnUpdateSelected | WFCActionFnUpdateMainAndSelected | WFActionFnCallTrigger | WFActionFnCallSingleEntity | WFActionFnDownloadFiles | WFActionFnRedirect | WFActionFnCallReport | WFActionFnCallWebhook | WFActionFnCallExternalRequest | WFActionExportInDynamicSchema | WFActionFnCallExceptionModal,
  group_buttons?: WorkflowConfigActionsGroupButtons,
  /**
   * Caso a action seja [multiple-action], utilizar IActionDataMultipleAction
   * Caso a action seja [delete-datas], utilizar IActionDataDeleteDatasNetwork para mais opções
   */
  data?: any
}
export interface WorkflowConfigActionsGroupButtons{
  id: string,
  alt: string,
  icon?: AvailableIcons,
}
export interface WorkflowConfigExtendsType {
  flow_id: string
}
export interface ConfigPermissionType {
  /**
   * Usa 100% as permissões (usuários, grupos e ações) do fluxo informado. \
   * Com extends, groups e actions ficam vazios e são preenchidos com os do pai na leitura.
   */
  extends?: WorkflowConfigExtendsType,
  groups: PermissionType[]
  actions: string[]
}
/** Sidebar do fluxo pai, enviada na execução quando o fluxo tem `menu.extends`. */
export interface WorkflowMenuSourceType {
  flow_id: string,
  title: string,
  config: Pick<WorkflowConfigType, 'view_modes' | 'exception_views' | 'menu' | 'slas' | 'calendar' | 'visual_management' | 'open_dialog'>,
  entities?: Record<string, FlowEntityInfo>,
  /** Ações do usuário no fluxo pai */
  flow_actions_permitted: string[]
}
export interface WorkflowRoutinesType {
  view?: {
    title: string,
    icon?: AvailableIcons,
    permission: string,
  },
  executors: AvailableRoutinesExecutorsType[],
}
export const availableExecutorsTypes: (AvailableRoutinesExecutorsType['type'])[] = ['sync-ivrim-big-data', 'integration-omie', 'manage-flow', 'make-notifications', 'bot', 'exception']
export type AvailableRoutinesExecutorsType = WorkflowRoutinesExecutorIBD | WorkflowRoutinesExecuterIOmie | WorkflowRoutinesManageFlow | WorkflowRoutinesMakeNotifications | WorkflowRoutinesBot | WorkflowRoutinesException
export type WeekDays = 'SUNDAY' | // Domingo
  'MONDAY'   | // Segunda-feira
  'TUESDAY'  | // Terça-feira
  'WEDNESDAY'| // Quarta-feira
  'THURSDAY' | // Quinta-feira
  'FRIDAY'   | // Sexta-feira
  'SATURDAY'   // Sábado
  ;
type WeekDayInterval = {
  type: 'weekly';
  /**
   * - Informe os dias da semana em que a rotina será executada \
   * - Opções: \
   *  'SUNDAY' = Domingo \
   *  'TUESDAY' = Terça \
   *  'WEDNESDAY' = Quarta \
   *  'THURSDAY' = Quinta \
   *  'FRIDAY' = Sexta \
   *  'SATURDAY' = Sábado
   */
  days: WeekDays[];
}
type MonthDayInterval = {
  type: 'monthly';
  /**
   * - Informe os dias do mês em que a rotina será executada \
   * - Do dia 1 ao 31 ou 'last-day', se o valor informado maior que 31 será last-day
   */
  days: (number | 'last-day')[]; // Array de números de 1 a 31
}
interface WorkflowRoutinesExecutorBase {
  /** Utilizada para a rotina poder ser chamada por outros lugares */
  key?: string,
  name: string,
  description: string,
  last_executed_in?: Date,
  /**
   * Qual horário a rotina será executada. Por padrão ela é executada imediatamente, \
   * caso queira definir, o horário é de 00:30 até 23, pulando de meia em meia hora \
   * (.5 = 30min)
   */
  time_to_exec?: 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5 | 5.5 | 6 | 6.5 | 7 | 7.5 | 8 | 8.5 | 9 | 9.5 | 10 | 10.5 | 11 | 11.5 | 12 | 12.5 | 13 | 13.5 | 14 | 14.5 | 15 | 15.5 | 16 | 16.5 | 17 | 17.5 | 18 | 18.5 | 19 | 19.5 | 20 | 20.5 | 21 | 21.5 | 22 | 22.5 | 23,
  /**
   * Intervalo(em dias) em que a rotina repetirá. \
   * Por padrão o valor é 1 (todo dia) \
   * Abra um object para ter acesso a dias especificos: dias da semana ou dias do mês
   */
  interval?: number | WeekDayInterval | MonthDayInterval,
}
export interface WorkflowRoutinesExecutorIBD extends WorkflowRoutinesExecutorBase {
  type: 'sync-ivrim-big-data'
  data?: WorkflowRoutinesExecutorIBDData
}
export interface WorkflowRoutinesExecutorIBDData {
  db_name: string,
  exception?: 'duzani-theme',
  data?: {
    client_ivrim: string,
    cost_center: string
  }

}
export const availableIBDExeptions: (WorkflowRoutinesExecutorIBDData['exception'])[] = ['duzani-theme']
export interface WorkflowRoutinesExecuterIOmie extends WorkflowRoutinesExecutorBase {
  type: 'integration-omie',
  data: {
    scope: "financial-movements",
    /** Record<path-no-omie, path-no-flow-data.data> */
    match: Record<string, string>,
    /** Query para selecionar flowDatas */
    query: Record<string, any>,
    /**
     * Estratégia de recuperação de flowDatas, utilizada quando \
     * os registros do omie não deram match com os flowDatas disponíveis,
     * pode ser configurada uma pesquisa de recuperação nos demais
     * flowDatas.
     */
    recovery?: {
      /** Condição para o movimento ser válido p/ recuperação  */
      condition?: string,
      /** Query adicionada na pesquisa de mais flowDatas */
      query: Record<string, any>,
    },
    effects: {
      /** String Conditional */
      condition?: string,
      /** Record<path-no-flow-data.data, path-na-resposta> */
      data: Record<string, string>
    }[]
  }
}
export interface WfRoutinesManageFlowEventIfmFinalizeTechnicianCalls{
  id: '@ifm-finalize-technician-calls',
  data: {
    /**
     * Por padrão(false) o evento necessita que informe o id do técnico para \
     * finalizar técnico a técnico, mas se passar a flag [finalize_all] = true \
     * irá resetar de todos os técnicos de uma vez.
     */
    finalize_all?: boolean,
    entity_keys: {
      technicians: string,
      unavailability?: string,
    }
  }
}
export interface WfRoutinesManageFlowEventResetContactStep{
  id: '@reset-contact-step',
  data: {
    /** Referência que liga o flow-data ao flow-message-contact */
    phone_ref: string,
    append_values?: Record<string, any>
  }
}
export interface WfRoutinesManageFlowEventSendWhatsappMessages {
  id?: '@send-whatsapp-messages',
  data?: any
}
export interface WfRoutinesManageFlowEventNotify {
  id: '@notify',
  data?: any
}
export type WorkflowRoutinesManageFlowEvent = WfRoutinesManageFlowEventIfmFinalizeTechnicianCalls | WfRoutinesManageFlowEventResetContactStep | WfRoutinesManageFlowEventSendWhatsappMessages | WfRoutinesManageFlowEventNotify;
export interface WorkflowRoutinesManageFlow extends WorkflowRoutinesExecutorBase {
  type: 'manage-flow',
  data: {
    /** 
     * Query de consulta do flowData seguindo padrões do mongodb. Com suporte ao \
     * codehelper ```__@now__```. O codehelper pode ser identificado caso esteja em \
     * alguma dessas condições:
     * - value : string
     * ```
     *  query: {
     *    'field': '__@codehelper__'
     *  }
     * ```
     * - value: object, contendo uma das chaves: $lt, $lte, $gt, $gte, $in
     * ```
     *  query: {
     *    'field': {
     *       $lt: '__@codehelper__'
     *    }
     *  }
     * ```
     */
    query: any,
    /** Se true, grava sem gerar histórico e sem atualizar o updated_at */
    skip_history?: boolean,
    /** Efeitos colaterais nos registros encontrados */
    effects: {
      condition?: string,
      /** Se for true, irá interromper a execução a primeira ocorrência verdadeira */
      breakExec?: boolean,
      events?: WorkflowRoutinesManageFlowEvent[]
      /**
       * Se adicionar deleted_at = true, ele irá excluir o registro
       */
      append: Record<string, any>,
      descriptions?: {
        condition?: string,
        description: string
      }[],
      counter?: {
        path: string;
        mode: 'increment' | 'decrement';
        value?: number;
      };
      handlers?: HandlersType & { path: string }
    }[],
    event_after_all?: WorkflowRoutinesManageFlowEvent[]
  }
}
export interface WorkflowRoutinesMakeNotifications extends WorkflowRoutinesExecutorBase {
  type: 'make-notifications',
  data: Array<Omit<WorkflowConfigNotificationType, 'condition' | 'separate_shipping'> & {
    /** 
     * Query de consulta do flowData seguindo padrões do mongodb. Com suporte ao \
     * codehelper ```__@now__```. O codehelper pode ser identificado caso esteja em \
     * alguma dessas condições:
     * - value : string
     * ```
     *  query: {
     *    'field': '__@codehelper__'
     *  }
     * ```
     * - value: object, contendo uma das chaves: $lt, $lte, $gt, $gte, $in
     * ```
     *  query: {
     *    'field': {
     *       $lt: '__@codehelper__'
     *    }
     *  }
     * ```
     */
    query: any,
    /**
     * Defina o nome da variável que conterá todos os flow-datas \
     * encontrados no query.
     * 
     * flow-datas (default)
     */
    data_id?: string,
    /**
     * A separação de disparo deve acontecer apenas no makeNotifications \
     * Não ha suporte para essa funcionalidade combinada com a rotina
     */
    separate_shipping?: boolean
  }>
}
export type WorkflowRoutinesBotExceptions = 'ability-retorization' | 'ability-retorization-external' | 'ability-scheduling' | 'ability-verify-queue'; 
export interface WorkflowRoutinesBot extends WorkflowRoutinesExecutorBase {
  type: 'bot',
  exception?: WorkflowRoutinesBotExceptions,
  /**
   * Qual horário a rotina deve ser encerrada. o horário é de 00:30 até 23, pulando de meia em meia hora \
   * (.5 = 30min)
   */
  maximum_execution_time?: 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5 | 5.5 | 6 | 6.5 | 7 | 7.5 | 8 | 8.5 | 9 | 9.5 | 10 | 10.5 | 11 | 11.5 | 12 | 12.5 | 13 | 13.5 | 14 | 14.5 | 15 | 15.5 | 16 | 16.5 | 17 | 17.5 | 18 | 18.5 | 19 | 19.5 | 20 | 20.5 | 21 | 21.5 | 22 | 22.5 | 23,
  /** Tempo minimo e de 5 minutos  */
  waiting_time: number,
  data: any
}
export interface WorkflowRoutinesException extends WorkflowRoutinesExecutorBase{
  type: 'exception',
  exception: string,
  data?: any
}
export interface WFActionFnCallWebhook {
  type: 'call-webhook',
  webhook: string
}
export interface WFActionFnCallExternalRequest {
  type: 'call-external-request',
  props: {
    url: string,
    method: 'GET'
  },
  auth?: AuthPublicRouteType,
  mode: 'merge',
  schema: Record<string, ExternalRequestSchema>,
  effects?: {
    /** Efeito considerado apenas em caso de (sucesso, erro ou sempre respectivamente) */
    only: 'success' | 'error' | 'always',
    condition?: string,
    /** Valores que serão atualizados no flowData */
    append_values: Record<string, any>
    /** Interromper os efeitos colaterais assim que o primeiro der match no condition */
    breakExec?: boolean
  }[]
}
export interface WFActionFnCallExceptionModal{
  type: 'call-exception-modal',
  exception: string
}
export interface ISearchTypeFilter {
  ref: string;
  name: string;
  mode: 'compatibility' | 'exact'
}
export interface WorkflowConfigOpenDialogType{
  icon?: AvailableIcons,
  title: string,
  filters?:  Omit<ISearchTypeFilter, 'mode'>[]
}

export interface WorkflowConfigActivePanel {
  action_permissions: string[],
  query: any,
  description: {
    single: string,
    plural: string
  },
  view_mode?: string
}