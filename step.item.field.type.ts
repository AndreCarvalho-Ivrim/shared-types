import { ConfigViewModeColumnsType, ItemOrViewOrWidgetOrIntegration } from ".";

export type StepItemAttrTypeType = 'text' | 'textarea' | 'select' | 'select-multiple' | 'radio' | 'checkbox' | 'date' | 'file' |  'file-multiple' |  'group-collapse' | 'custom' | 'datetime' | 'select-details';
export const stepItemAttrTypeFormatted : Record<StepItemAttrTypeType,string> = {
  text: 'Entrada de Texto',
  textarea: 'Entrada de Texto Grande',
  select: 'Entrada de Seleção',
  'select-multiple': 'Entrada de Seleção Multipla',
  radio: 'Caixa de Seleção',
  checkbox: 'Caixa de Multipla Escolha',
  date: 'Date',
  datetime: 'Data e Hora',
  file: 'Upload de Arquivo',
  'file-multiple': 'Upload de Multiplos Arquivos',
  'group-collapse': 'Grupo de Campos Intercalável',
  custom: 'Customizado',
  'select-details': 'Entrada de Seleção com Detalhes'
};

export type StepItemAttrMaskType = 'email' | 'number' | 'money' | 'cpf' | 'cnpj' | 'cpf-cnpj' | 'cep' | 'phone' | 'uppercase' | 'navbar';
export const stepItemAttrMaskType : Record<StepItemAttrMaskType,string> = {
  email: 'E-mail',
  number: 'Número',
  money: 'Valor Monetário',
  cpf: 'CPF',
  cnpj: 'CNPJ',
  'cpf-cnpj': 'CPF/CNPJ',
  cep: 'CEP',
  phone: 'Telefone',
  uppercase: 'Letras Maiúsculas',
  /** Apenas para radio: renderiza as opções como barra de navegação */
  navbar: 'Barra de Navegação',
};
export type StepItemAttrMaskDynamicType = {
  type: 'number',
  /**
   * Separador Number: "-", "."
   */
  pattern: string,
  autocomplete?: { fill: string, direction: 'left' | 'right' },
  /** Quando esse campo está habilitado é possível desativar a formatação da máscara */
  optional?: boolean
}
export type StepItemAttrMaskStringType = {
  type: 'string',
  /**
   * Palavras que devem permanecer 100% em minúsculas
   */
  lowercaseWords: string[],
  /**
   * Quando esse campo está habilitado é possível desativar a formatação da máscara
   * 
   * Obs. Só funciona se o item possuir label
   **/
  optional?: boolean
}
export type ThemeColorType = 'primary' | 'success' | 'light' | 'danger' | 'warning' | 'info' | 'purple';
export type TargetModeType = 'single' | 'multiple' | 'trigger' | 'final';
export type StepItemModeType = 'field' | 'view' | 'widget' | 'integration';

export interface ValueAndNameStringType{
  value: string,
  name: string,
  condition?: string,
  /**
   * Cor de um badge/indicador exibido no início da opção (select).
   * Tem prioridade sobre o `options_color` do item.
   */
  color?: ThemeColorType,
  /**
   * Gates da opção: se alguma `condition` for satisfeita, a opção fica
   * **desabilitada** (visível, não selecionável) e mostra a `message` num
   * tooltip ao passar o mouse num ícone.
   */
  disabled_if?: { condition: string, message: string }[],
  /**
   * Adicione outras chaves com o prefix outhers. para que a seleção \
   * gere o preenchimento de um campo adjacente.
   */
  [key: string]: any,
  description?: string,
  disabled?: {
    disabled: boolean;
    condition?: string;
    message?: string;
  }
}
export interface IDefaultValue{
  value: any,
  condition: string
}
export interface IDynamicEntityQueryExtend {
  /** Propriedade que armazenará o resultado no objeto local. */
  ref: string;
  entity: string;

  /** Futuramente, poderá suportar o modo find-many. */
  mode: "find-one";

  /**
   * Suporta code-helpers e shortcodes:
   * - <variável>: busca no observer.
   * - flow_data:<variável>: busca no flow-data.
   * - extends:<ref.variável>: busca nos dados do extends.
   */
  query: any;
  break_if_empty?: boolean;
}

export interface IDynamicEntityQuery {
  condition?: string;

  /**
   * Requisições adicionais cujos resultados ficam disponíveis
   * em um objeto local para injeção na query principal.
   */
  extends: IDynamicEntityQueryExtend[];

  /**
   * Suporta code-helpers e shortcodes:
   * - <variável>: busca no observer.
   * - flow_data:<variável>: busca no flow-data.
   * - extends:<ref.variável>: busca nos dados do extends.
   */
  query: any;
}
export interface StepItemType{
  key: string,
  type: StepItemAttrTypeType,
  mode: 'field',
  mask?: StepItemAttrMaskType,
  dynamic_mask?: StepItemAttrMaskDynamicType | StepItemAttrMaskStringType,
  label?: string,
  placeholder?: string,
  subtitle?: string,
  options?: ValueAndNameStringType[],
  /**
   * Exibe um badge colorido no início de cada opção do select, reaproveitando o
   * mapa valor→cor de uma coluna dos view_modes (mantido pela Gestão Visual).
   * Notação: `@view-mode:<id-da-coluna>` (ex.: `@view-mode:status`).
   * Uma opção com `color` próprio sobrescreve esse mapa.
   */
  options_color?: string,
  /** a single_option deve existir em options,
   * quando essa opção for selecionada as outras serão deselecionadas
   * caso essa esteja selecionada e outra seja selecionada essa será deselecionada  */
  single_option?: ValueAndNameStringType[],
  /** 
   * Utilizar @flow-data: para adicionar o value do flow data ao value do campo como default \
   * IDefaultValue[]: utilizado para definir o default value de acordo com condicional
   * */
  defaultValue?: any;
  required?: boolean,
  required_if?: string,
  switch_required_if?: string[],
  rules?: {
    min?: number,
    max?: number,
    conditional_max?: Record<string, number>,
    /**
     * - \@today: Minimo hoje com precisão de dia
     * - \@now: Minimo com precisão de segundos
     * - \@tomorrow: Amanhã
     * - -2d ou +2d (menos ou mais de dois dias)
     */
    minDate?: '@today' | '@now' | '@tomorrow' | string
    /** Segue a mesma regra do minDate */
    maxDate?: '@today' | '@now' | '@tomorrow' | string
    /**
    * Hora mínima permitida no formato HH:mm
    * Exemplo: '08:00'
    */
    minHour?: `${number}${number}:${number}${number}`

    /**
    * Hora máxima permitida no formato HH:mm
    * Exemplo: '18:00'
    */
    maxHour?: `${number}${number}:${number}${number}`
    minuteStep?: number,
    /**
     * Válido apenas para file-multiple
     */
    file_accept?: AvailableFileAccept[],
    /**
     * Válido apenas para file-multiple. Arquivos privados só podem ser acessados por usuários logados da empresa.
     * Quando omitido, usa a privacidade padrão da galeria (public).
     */
    privacy?: 'public' | 'private',
    render?: string,
    switch_render?: string[],
    /**
     * AVAILABLE CUSTOM RULES\n
     * - [ignore]: Irá ignorar o campo na hora de salvar(só existe para controle de layout[geralmente usado em renderização \
     * condicional]), ou pesquisar
     * - [omit-if-empty]: Essa configuração é valida para campos select, geralmente quando utilizam conditional options ou \
     * autocomplete, para que o campo seja omitido caso não haja nenhuma opção válida.
     * - [omit-gallery]: Essa configuração é valida para file-multiple, para remover a funcionalidade de galeria
     *  
     * As regras abaixo só funcionam quando o Step.rule.customRule === '@find'
     * - [@find:select-unique (default)]: Irá usar este campo para pesquisa exata, e retornará apenas 1 resultado
     * - [@find:select]: Irá usar este campo para pesquisa exata ('texto pesquisado' === 'texto no banco')
     * - [@find:text]: Irá usar este campo para pesquisa parcial ('texto no banco'.includes('texto pesquisado'))
     * - [@find:date]: Irá usar este campo para pesquisa de range de data ('data no banco' está no 'range pesquisado')
     * - [@find:list]: Irá usar este campo para pesquisa em uma lista (['array pesquisado'].includes('texto no banco'))
     * - [@select-multiple-and-prorating]: Irá lidar com select multiplo e com capacidade de rateio e agrageção de dados
     * - [@filter-options]: Irá lidar com configurações adicionais para o options.
     */
    customRules?: string,
    step?: number,
    /** Se for type string é um strc(string conditional) */
    disabled?: boolean | string,
    dynamic_value?: string,
    restrictions?:{ condition: string, message: string, is_alert?: boolean }[],
    /**
     * Número de colunas. Válido para campos checkbox e radio
     */
    columns?: 1 | 2 | 3 | 4 | 5,
    /**
    * Apenas disponível na pesquisa de satisfação covabra
    */
    translate_options?: boolean,
    /**
    * Apenas disponível para textarea
    */
    rows?: number,
    /**
    * Esconde o campo
    */
    hidden?: boolean | string,
    // Valida CNPJ
    validate_cnpj?: boolean | string,
    // Valida CPF
    validate_cpf?: boolean | string,
    // Valida CPF ou CNPJ
    validate_cpf_cnpj?: boolean | string,
  },
  observer?: boolean,
  items?: ItemOrViewOrWidgetOrIntegration[],
  autocomplete?: {
    /** 
     * Se iniciar com @ está se referindo alguma função hardcode, e não ao flow-entities, \
     * e se quiser usar um flow-entities externo deve iniciar com id do fluxo separado por \
     * \# como no exemplo abaixo:
     * 
     * ``` <flow-id>#<entity-key> ```
     * 
     * hardcode válidos:
     * - \@banks: Lista de bancos
     * - \@availableBranchsOfActivity: Lista de ramos de atividade
     * - \@cep-autocomplete: Autocomplete de CEP
     * - \@options: A lista será determinada no options do item
     * - \@fn-exception:\<variation\>: Chamará uma exceção do backend. Caso queira passar parametros, use a prop 'data'
     * - \@flow-data:\<path-on-flow-data\>: Usuário uma propriedade de dentro do próprio flow-data para gerar as opções
     */
    name: string,
    /**
     * Quando utilizada essa função em um checkbox, ele armazena um array de objetos ao invés de um array primitivo \
     * com os values selecionados ficando em uma prop declarada nesse campo, e os demais outhers que compartilham da \
     * mesma raiz do caminho.
     */
    value_path?: string,
    /**
     * autocomplete.response => field to fill
     * ```
     * interface ToFillOnSelect{
     *   // Valor mostrado na option do select 
     *   name: '<path-na-resposta>',
     *   // Valor no value da option do select
     *   value: '<path-na-resposta>',
     *   // Gerar preenchimento em outros campos, com base no selecionar
     *   [outhers.<path-no-flow-data>]?: '<path-na-resposta>'
     * }
     * // * (caso seja um array primitivo pode usar o valor this para se referir ao próprio conteúdo)
     * ```
     * 
     * 
     * Quando autocomplete do tipo \@cep, o segundo parametro do record será \
     * o id dos campos que serão preenchidos, com o primeiro parametro tendo \
     * os seguintes valores válidos: logradouro, complemento, bairro, localidade, \
     * uf, ibge, gia, ddd, siafi, numero.
     * 
     * Importante: Para o autocomplete de cep afetar os demais campos é necessário em \
     * cada respectivo campo configurar o customData com o \@cep-autocomplete
     */
    toFill?: Record<string, string>,
    /** 
     * Mapeia campos da entidade selecionada para preencher automaticamente outros componentes da tela.
     * 
     * @example
     * autoFillTrigger: { 
     *   'campo_na_entidade': 'id-no-customData-do-destino' 
     * }
     * 
     * O componente de destino deve possuir:
     * customData: { mode: '@auto-fill', id: 'id-no-customData-do-destino' }
     */
    autoFillTrigger?: Record<string, string>,
    /**  Possibilidade de injetar opções */
    append_options?: {
      mode: 'before' | 'after',
      options: any[]
    }
    trigger?: { mode: 'keyup' } | {
      mode: 'clickToNext',
      target: string
    }
    /**
     * String condition, para filtrar os dados do autocomplete. \
     * Para acessar variáveis considere que:
     * - $\<variavel>: É uma variável dentro do valor retornado
     * - $flow_data:\<variavel>: É uma variável dentro do flow_data
     * - $observer:\<variavel>: É uma variável observável alterada em tempo de execução
     */
    filter_condition?: string,
    /** Adiciona uma opção no final para adicionar registro na base  informada */
    add_more_options?: boolean,
    data?: any,
    /**
     * Mensagem que será mostrada quando o autocomplete não retornar nenhum resultado.
     */
    empty_raw?: string | {
      message: string,
      /**
       * Possui suporte as variáveis:
       * - \@flow_actions : string[]
       * - \@group_permission : string
       * - \@can_add_more_options : boolean
       * - flow_data:\<variavel>
       * - <variavel> (variáveis do observer)
       **/
      condition: string
    }[],
    /**
     * Cada posição do array que não tiver condition ou a condition for verdadeira \
     * ira agragar na query que será enviada na requisição da entidade dinâmica
     **/
    queries?: IDynamicEntityQuery[];
  },
  customData?: StepItemCustomDataSettings | StepItemCustomDataEditableTable | StepItemCustomDataCepAutocomplete | StepItemCustomDataCheckboxInHierarchy | StepItemCustomDataNumberWithUnitOfMeasurement | StepItemCustomDataEditableTableInline | StepItemCustomJson | StepItemCustomDataBudgetIndicator | StepItemCustomDataSpotSellingSummary | StepItemCustomDataSpotSellingCostTable | StepItemCustomDataQuotationMap | StepItemCustomDataPurchaseTriage | {
    mode: '@select-multiple-and-prorating' | '@filter-options' | '@cluster-stores' | '@commercial-calculator' | '@network-array-table' | '@consult-ean',
    settings?: any
  },
  /**
   * "Edição Rápida": ao alterar o valor do campo, dispara uma request unitária
   * para o backend (sem submeter o formulário) salvando só esse campo. Enquanto
   * a request está em andamento o submit do formulário fica bloqueado.
   * Suportado hoje em campos `select`.
   */
  quick_update?: QuickUpdateConfigType,
  is_expanded?: boolean
}
export type AvailableFileAccept = 'pdf';
export interface QuickUpdateConfigType{
  /** Nome da fn-exception que grava o campo. Default: `isac-quick-update`. */
  exception?: string,
  /**
   * Ação (`flow_actions_permitted`) exigida para ENVIAR a request. Sem ela o
   * campo ainda muda localmente (e vai junto no submit normal do formulário),
   * mas nenhuma request unitária é disparada.
   */
  permission?: string,
  /** Params estáticos extras enviados no body da request. */
  additional_params?: Record<string, any>,
}

export type AvailableCustomItemModeType = '@select-multiple-and-prorating' | '@filter-options' | '@list' | '@editable-table' | '@checkbox-in-hierarchy' | '@link' | '@redirect-to' | '@json' | '@cluster-stores' | '@commercial-calculator' | '@budget-indicator' | '@spot-selling-summary' | '@spot-selling-cost-table' | '@switch' | '@tooltip' | '@quotation-map' | '@purchase-triage';
export const availableCustomItemMode : AvailableCustomItemModeType[] = ['@select-multiple-and-prorating', '@filter-options', '@list', '@editable-table', '@checkbox-in-hierarchy', '@link', '@redirect-to', '@cluster-stores', '@commercial-calculator', '@budget-indicator', '@spot-selling-summary', '@spot-selling-cost-table', '@switch', '@tooltip', '@quotation-map', '@purchase-triage'];
export interface StepItemCustomDataSettings{
  mode: '@list',
  settings: {
    mode: 'inline' | 'modal',
    /** Título que aparecerá no modal */
    title?: string,
    resume: ConfigViewModeColumnsType[],
    /** Utilizado para gerar novos valores a partir do split de um campo */
    split_field?: {
      key: string,
      separator: string
    }
    disable_separators?: boolean,
    omit_label?: boolean,
  }
}
export interface StepItemCDETTableType extends ConfigViewModeColumnsType{
  required: boolean
}
export interface StepItemCustomDataEditableTable{
  mode: '@editable-table',
  settings: {
    /** Título que aparecerá no modal */
    title?: string,
    initial_value?: Record<string, any>[],
    readonly_if_fillable?: boolean,
    addable?: boolean,
    /**
     * - table(default): linhas clicáveis, botão "+" no rodapé.
     * - card: cada registro num card(primeira coluna em negrito, as \
     * demais numa linha de apoio), com busca e botão de adicionar no \
     * header — mesmo padrão da tela de Cliente do Gerenciador Comercial.
     **/
    variant?: 'table' | 'card',
    /**
     * Dividir uma coluna em N colunas, para acessar objeto interno
     */
    divide_columns?: Record<string, {
      key: string,
      label: string,
      type: StepItemAttrTypeType,
      mask?: StepItemAttrMaskType,
      required?: boolean
    }[]>
    replicate?: boolean | Record<string, string>,
    /**
     * Função que utiliza um item múltiplo como base para gerar multiplas \
     * linhas do editable-table, replicado os demais valores.
     **/
    spread_it_all?: {
      /** Elemento que será usado como base para o spread operator */
      target: string
    },
    /**
     * Se tiver items do tipo select-multiple, essas opções será usada para não permitir selecionar a mesma opção caso já selecionada
     **/
    not_repeat_option?: boolean,
    /**
     * Campos que serão ocultados no editable-table /
     * mas no back-end serão validados
     * */
    field_blacklist?: string[],
    disable_row_deletion?: boolean,
    disable_add_row?: boolean,
    /** Remove as duas <hr> que separam o campo do resto do formulário(acima do label, abaixo do bloco) */
    disable_separators?: boolean,
    restrictions?: EditableTableRestriction[]
  }
}
export interface EditableTableRestriction{
  type: 'exception',
  name: string, // Nome da exceção de validação
  data?: any
}
export interface EditableTableInlineInputs{
  key: string,
  type: 'text'
}
export interface StepItemCustomDataEditableTableInline{
  /** o @editable-table-inline tem suporte apenas a input de texto  */
  mode: '@editable-table-inline',
  settings: {
    /**
     * Define quais colunas serão inputs
     * */
    input_columns: EditableTableInlineInputs[],
    /** Título que aparecerá no modal */
    title?: string,
    initial_value?: Record<string, any>[],
    readonly_if_fillable?: boolean,
    replicate?: boolean | Record<string, string>,
    /**
     * Função que utiliza um item múltiplo como base para gerar multiplas \
     * linhas do editable-table, replicado os demais valores.
     **/
    spread_it_all?: {
      /** Elemento que será usado como base para o spread operator */
      target: string
    },
    /**
     * Campos que serão ocultados no editable-table /
     * mas no back-end serão validados
     * */
    field_blacklist?: string[],
    disable_row_deletion?: boolean,
    disable_add_row?: boolean,
    /** Configurações da planilha de exportação ou importação */
    sheets?: {
      export_sheet?: { name: string },
      import_sheet?: { name: string },
    },
    editable_row_condition?: string,
    /** Colunas select em que a opção escolhida numa linha some das outras */
    unique_columns?: string[]
  }
}
export interface StepItemCustomDataCepAutocomplete{
  mode: '@cep-autocomplete' | '@trigger-autocomplete',
  /** NÃO UTILIZADO */
  settings?: any,
  id: string
}
export type RecursiveRecordStrStr = {
  [key: string]: string | RecursiveRecordStrStr;
};
export interface StepItemCustomDataCheckboxInHierarchy{
  mode: '@checkbox-in-hierarchy',
  settings: {
    options: RecursiveRecordStrStr
  }
}
export interface StepItemCustomDataNumberWithUnitOfMeasurement{
  mode: '@number-with-unit-of-measurement',
  settings: {
    convertion: string,
    /** Chave da propriedade em que ficará salvo o valor real do componente */
    real_key: string,
    select: {
      key: string,
      options: Array<{
        name: string,
        value: string,
        scale: number
      }>,
      placeholder?: string
    },
    converted: { key: string }
  }
}
export interface StepItemCustomJson{
  mode: '@json',
  settings: { hidden?: boolean }
}
export interface StepItemCustomDataBudgetIndicator{
  mode: '@budget-indicator',
  settings?: {
    value_key?: string,
    cost_centers_key?: string,
    nature_key?: string,
    nature_id_key?: string,
    due_date_key?: string
  }
}
export interface StepItemCustomDataSpotSellingSummary{
  mode: '@spot-selling-summary',
  settings: {
    people_key: string,
    materials_key: string,
    equipments_key: string,
    services_key?: string,
    taxes_percent_key: string,
    /** Chave do campo com o valor do faturamento */
    billing_value_key: string,
    cbs_percent_key?: string,
    ibs_percent_key?: string
  }
}
export interface StepItemCustomDataSpotSellingCostTable{
  mode: '@spot-selling-cost-table',
  settings: {
    /** equipments/materials buscam itens da LPU vigente da matriz; free é digitado na linha */
    variation: 'equipments' | 'materials' | 'free',
    /** Datas da atividade, usadas para calcular as diárias (equipments) */
    start_date_key?: string,
    end_date_key?: string,
    client_vertical_key?: string,
    /** Exibe a coluna de quantidade na variação free (default: true) */
    with_quantity?: boolean
  }
}
export interface StepItemCustomDataPurchaseTriage{
  mode: '@purchase-triage',
  settings: {
    /** Base de itens do estoque (aceita "<flow_id>#<entity_key>"). Campos: code, description, status, available_balance, physical_balance, reserved_balance */
    stock_entity: string,
    /** Status considerado ativo na base. Default: Ativo */
    active_status?: string
  }
}
export interface StepItemCustomDataQuotationMap{
  mode: '@quotation-map',
  settings?: {
    items_key?: string,
    /** Considera só as linhas em que row[key] === value */
    items_filter?: { key: string, value: string },
    /** Usa row[quantity_key] como quantidade do item e ignora as linhas com valor ≤ 0 */
    quantity_key?: string,
    /** Mínimo de cotações antes de exigir justificativa de exceção (padrão 3) */
    min_quotations?: number,
    supplier_autocomplete?: {
      entity: string,
      map: {
        name: string,
        cnpj?: string,
        contact?: string,
        payment_term?: string,
        status?: string
      }
    },
    /** Mostra o último preço pago por item (vencedora mais recente da base, por código do estoque ou nome) */
    last_price?: { entity: string }
  }
}
