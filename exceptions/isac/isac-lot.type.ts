export interface LotItem{
  request_id: string,
  pr_id: string,
  cost_center: string,
  item_index: number,
  product: string,
  unit: string,
  quantity: number,
  unit_price: number,
  total: number,
}

/** Card de fornecedor que recebeu itens do pedido de origem */
export interface LotCardRef{
  _id: string,
  pr_id: string,
  supplier: string,
  status: string,
  items_count: number,
  order_number?: string,
  expected_delivery?: string,
}

/** Pedido de origem com itens no card do fornecedor */
export interface LotOriginRef{
  _id: string,
  pr_id: string,
  cost_center: string,
  items_count: number,
}
