export interface Tarefa {
  id: number
  titulo: string
  descricao: string
  status: 'a-fazer' | 'fazendo' | 'concluido'
  criadoEm: string
  etiqueta: string
}