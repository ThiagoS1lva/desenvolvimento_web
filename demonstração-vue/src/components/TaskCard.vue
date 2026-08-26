<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Tarefa } from '../tipos'

const props = defineProps<{ tarefa: Tarefa; arrastando: boolean }>()
const emit = defineEmits<{
  excluir: []
  atualizar: [titulo: string]
  'inicio-arrasto': [id: number]
  'fim-arrasto': []
}>()

function iniciarArrasto(evento: DragEvent) {
  evento.dataTransfer?.setData('text/plain', String(props.tarefa.id))
  if (evento.dataTransfer) evento.dataTransfer.effectAllowed = 'move'
  emit('inicio-arrasto', props.tarefa.id)
}

const CORES_ETIQUETA: Record<string, string> = {
  estudo: '#3b82f6',
  design: '#8b5cf6',
  trabalho: '#0b9f95',
  escola: '#e8a33d',
  pessoal: '#4caf7d',
}

const dataFormatada = computed(() =>
  new Date(props.tarefa.criadoEm).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  }),
)

// Edição inline: alterna entre o título e um input com v-model
const editando = ref(false)
const rascunho = ref('')

function comecarEdicao() {
  rascunho.value = props.tarefa.titulo
  editando.value = true
}

function salvarEdicao() {
  const valor = rascunho.value.trim()
  if (valor && valor !== props.tarefa.titulo) {
    emit('atualizar', valor)
  }
  editando.value = false
}

function cancelarEdicao() {
  editando.value = false
}
</script>

<template>
  <article
    class="card"
    :class="{ 'card-arrastando': arrastando }"
    draggable="true"
    @dragstart="iniciarArrasto"
    @dragend="emit('fim-arrasto')"
  >
    <div class="card-cabecalho">
      <input
        v-if="editando"
        v-model="rascunho"
        class="card-edicao"
        type="text"
        aria-label="Editar título"
        @keydown.enter.prevent="salvarEdicao"
        @keydown.esc="cancelarEdicao"
        @blur="salvarEdicao"
      />
      <h3 v-else class="card-titulo" title="Clique para editar" @click="comecarEdicao">
        {{ tarefa.titulo }}
      </h3>
      <button class="botao-excluir" type="button" aria-label="Excluir tarefa" @click="emit('excluir')">
        ✕
      </button>
    </div>
    <p v-if="tarefa.descricao" class="card-descricao">{{ tarefa.descricao }}</p>

    <footer class="card-rodape">
      <span
        v-if="tarefa.etiqueta"
        class="card-etiqueta"
        :style="{ '--cor-etiqueta': CORES_ETIQUETA[tarefa.etiqueta] || '#6b7280' }"
      >
        {{ tarefa.etiqueta }}
      </span>
      <time :datetime="tarefa.criadoEm">{{ dataFormatada }}</time>
    </footer>
  </article>
</template>

<style scoped>
.card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 2px 6px rgba(30, 65, 64, 0.06);
  cursor: grab;
}

.card-arrastando {
  opacity: 0.4;
  cursor: grabbing;
}

.card-cabecalho {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.card-titulo {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.card-titulo:hover {
  color: var(--teal-dark);
}

.card-edicao {
  flex: 1;
  min-width: 0;
  padding: 2px 6px;
  border: 1px solid var(--teal);
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
}

.card-edicao:focus {
  outline: none;
}

.botao-excluir {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  color: var(--muted);
  background: transparent;
  font-size: 12px;
  line-height: 1;
}

.botao-excluir:hover {
  color: #c0392b;
  background: rgba(192, 57, 43, 0.1);
}

.card-descricao {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.card-rodape {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 12px;
}

.card-etiqueta {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  color: var(--cor-etiqueta);
  background: color-mix(in srgb, var(--cor-etiqueta) 12%, white);
}

.card-rodape time {
  font-size: 11px;
  color: var(--muted);
}
</style>