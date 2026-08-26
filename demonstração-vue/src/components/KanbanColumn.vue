<script setup lang="ts">
import { ref } from 'vue'
import type { Tarefa } from '../tipos'
import TaskCard from './TaskCard.vue'

const props = defineProps<{
  titulo: string
  cor: string
  status: Tarefa['status']
  tarefas: Tarefa[]
  arrastandoId: number | null
}>()

const emit = defineEmits<{
  excluir: [id: number]
  atualizar: [id: number, titulo: string]
  mover: [id: number, destino: Tarefa['status']]
  arrastar: [id: number]
  'parar-arrasto': []
}>()

const sobre = ref(false)

// Drag and drop nativo: dragenter/dragover destacam a coluna, drop move o card
function aoSoltar() {
  sobre.value = false
  if (props.arrastandoId !== null) {
    emit('mover', props.arrastandoId, props.status)
  }
}
</script>

<template>
  <section
    class="coluna"
    :class="{ 'coluna-sobre': sobre }"
    :style="{ '--cor-ponto': cor }"
    :aria-label="`Coluna ${titulo}`"
    @dragover.prevent="sobre = true"
    @dragenter.prevent="sobre = true"
    @dragleave.self="sobre = false"
    @drop.prevent="aoSoltar"
  >
    <h2 class="coluna-titulo">
      {{ titulo }}
      <span class="coluna-contador">{{ tarefas.length }}</span>
    </h2>

    <!-- v-for + :key: a chave única permite ao Vue reordenar os cards com eficiência -->
    <TaskCard
      v-for="tarefa in tarefas"
      :key="tarefa.id"
      :tarefa="tarefa"
      :arrastando="tarefa.id === arrastandoId"
      @excluir="emit('excluir', tarefa.id)"
      @atualizar="(titulo) => emit('atualizar', tarefa.id, titulo)"
      @inicio-arrasto="emit('arrastar', $event)"
      @fim-arrasto="emit('parar-arrasto')"
    />

    <p v-if="tarefas.length === 0" class="coluna-vazia">
      Nenhuma tarefa por aqui
    </p>
  </section>
</template>

<style scoped>
.coluna {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 320px;
  background: #fbfcfc;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px;
}

.coluna-titulo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  font-size: 15px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: var(--muted);
}

.coluna-titulo::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cor-ponto, var(--teal));
}

.coluna-contador {
  margin-left: auto;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  color: var(--muted);
  background: var(--line);
}

.coluna-sobre {
  border-color: var(--teal);
  background: color-mix(in srgb, var(--teal) 6%, #fbfcfc);
}

.coluna-vazia {
  flex: 1;
  display: grid;
  place-items: center;
  margin: 0;
  border: 1px dashed var(--line);
  border-radius: 8px;
  color: var(--muted);
  font-size: 13px;
}

@media (max-width: 820px) {
  .coluna {
    min-height: 140px;
  }
}
</style>