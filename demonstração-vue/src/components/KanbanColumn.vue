<script setup lang="ts">
import type { Tarefa } from '../tipos'
import TaskCard from './TaskCard.vue'

// Recebe a lista já filtrada pelo App (computed) e apenas exibe
defineProps<{
  titulo: string
  cor: string
  tarefas: Tarefa[]
}>()

const emit = defineEmits<{ excluir: [id: number]; atualizar: [id: number, titulo: string] }>()
</script>

<template>
  <section class="coluna" :style="{ '--cor-ponto': cor }" :aria-label="`Coluna ${titulo}`">
    <h2 class="coluna-titulo">
      {{ titulo }}
      <span class="coluna-contador">{{ tarefas.length }}</span>
    </h2>

    <!-- v-for + :key: a chave única permite ao Vue reordenar os cards com eficiência -->
    <TaskCard
      v-for="tarefa in tarefas"
      :key="tarefa.id"
      :tarefa="tarefa"
      @excluir="emit('excluir', tarefa.id)"
      @atualizar="(titulo) => emit('atualizar', tarefa.id, titulo)"
    />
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
</style>