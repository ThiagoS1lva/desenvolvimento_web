<script setup lang="ts">
import { computed, ref } from 'vue'
import KanbanColumn from './components/KanbanColumn.vue'
import TaskForm from './components/TaskForm.vue'
import type { Tarefa } from './tipos'

const COLUNAS: { id: Tarefa['status']; titulo: string; cor: string }[] = [
  { id: 'a-fazer', titulo: 'A Fazer', cor: 'var(--teal)' },
  { id: 'fazendo', titulo: 'Fazendo', cor: '#e8a33d' },
  { id: 'concluido', titulo: 'Concluído', cor: '#4caf7d' },
]

// ref: o estado reativo das tarefas, a fonte única da verdade
const tarefas = ref<Tarefa[]>([
  {
    id: 1,
    titulo: 'Estudar ciclo de vida do Vue',
    descricao: 'Revisar os hooks onMounted, onUpdated e onUnmounted',
    status: 'a-fazer',
    criadoEm: '2026-08-24',
    etiqueta: 'estudo',
  },
  {
    id: 2,
    titulo: 'Planejar layout responsivo',
    descricao: 'Esboçar a quebra de colunas para telas pequenas',
    status: 'a-fazer',
    criadoEm: '2026-08-25',
    etiqueta: 'design',
  },
  {
    id: 3,
    titulo: 'Revisar PR do formulário',
    descricao: 'Checar validação dos campos antes de aprovar',
    status: 'fazendo',
    criadoEm: '2026-08-23',
    etiqueta: 'trabalho',
  },
  {
    id: 4,
    titulo: 'Montar apresentação da aula',
    descricao: 'Slides sobre reatividade e o DOM virtual',
    status: 'fazendo',
    criadoEm: '2026-08-22',
    etiqueta: 'escola',
  },
  {
    id: 5,
    titulo: 'Finalizar relatório mensal',
    descricao: '',
    status: 'concluido',
    criadoEm: '2026-08-21',
    etiqueta: 'trabalho',
  },
  {
    id: 6,
    titulo: 'Organizar playlist de estudos',
    descricao: '',
    status: 'concluido',
    criadoEm: '2026-08-20',
    etiqueta: 'pessoal',
  },
])

// computed: derivam a lista de cada coluna a partir do array central,
// recalculando sozinhas sempre que o estado das tarefas mudar
const tarefasPorStatus = computed<Record<Tarefa['status'], Tarefa[]>>(() => ({
  'a-fazer': tarefas.value.filter((tarefa) => tarefa.status === 'a-fazer'),
  fazendo: tarefas.value.filter((tarefa) => tarefa.status === 'fazendo'),
  concluido: tarefas.value.filter((tarefa) => tarefa.status === 'concluido'),
}))

function adicionarTarefa(dados: Omit<Tarefa, 'id' | 'criadoEm'>) {
  const proximoId = Math.max(0, ...tarefas.value.map((tarefa) => tarefa.id)) + 1
  tarefas.value.push({
    id: proximoId,
    criadoEm: new Date().toISOString().slice(0, 10),
    ...dados,
  })
}

function excluirTarefa(id: number) {
  tarefas.value = tarefas.value.filter((tarefa) => tarefa.id !== id)
}

function atualizarTarefa(id: number, titulo: string) {
  const tarefa = tarefas.value.find((item) => item.id === id)
  if (tarefa) tarefa.titulo = titulo
}

const arrastandoId = ref<number | null>(null)

function iniciarArrasto(id: number) {
  arrastandoId.value = id
}

function finalizarArrasto() {
  arrastandoId.value = null
}

function moverTarefa(id: number, destino: Tarefa['status']) {
  const tarefa = tarefas.value.find((item) => item.id === id)
  if (tarefa && tarefa.status !== destino) {
    tarefa.status = destino
  }
  arrastandoId.value = null
}
</script>

<template>
  <header class="cabecalho">
    <h1>Kanban</h1>
    <p>Organize suas tarefas arrastando os cards entre as colunas</p>
  </header>

  <TaskForm @adicionar="adicionarTarefa" />

  <main class="quadro" aria-label="Quadro de tarefas">
    <!-- v-for + :key: a chave única permite ao Vue reordenar os elementos com eficiência -->
    <KanbanColumn
      v-for="coluna in COLUNAS"
      :key="coluna.id"
      :titulo="coluna.titulo"
      :cor="coluna.cor"
      :status="coluna.id"
      :tarefas="tarefasPorStatus[coluna.id]"
      :arrastando-id="arrastandoId"
      @excluir="excluirTarefa"
      @atualizar="atualizarTarefa"
      @mover="moverTarefa"
      @arrastar="iniciarArrasto"
      @parar-arrasto="finalizarArrasto"
    />
  </main>
</template>

<style scoped>
.cabecalho {
  text-align: center;
  padding: 40px 16px 24px;
}

.cabecalho h1 {
  margin: 0;
  font-size: 32px;
  letter-spacing: -0.5px;
}

.cabecalho p {
  margin: 8px 0 0;
  color: var(--muted);
}

.quadro {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  width: min(1080px, calc(100% - 32px));
  margin: 0 auto 40px;
  padding: 20px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: 0 12px 35px rgba(30, 65, 64, 0.12);
}

@media (max-width: 820px) {
  .quadro {
    grid-template-columns: 1fr;
  }
}
</style>