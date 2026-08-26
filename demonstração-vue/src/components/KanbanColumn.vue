<script setup lang="ts">
import { computed } from 'vue'
import type { Tarefa } from '../tipos'
import TaskCard from './TaskCard.vue'

// Recebe os dados da coluna via props, vindos do v-for no App
const props = defineProps<{
  titulo: string
  cor: string
  status: Tarefa['status']
  tarefas: Tarefa[]
}>()

// Filtra apenas as tarefas que pertencem a esta coluna
const tarefasDaColuna = computed(() =>
  props.tarefas.filter((tarefa) => tarefa.status === props.status),
)
</script>

<template>
  <section class="coluna" :style="{ '--cor-ponto': cor }" :aria-label="`Coluna ${titulo}`">
    <h2 class="coluna-titulo">{{ titulo }}</h2>

    <!-- v-for + :key: a chave única permite ao Vue reordenar os cards com eficiência -->
    <TaskCard
      v-for="tarefa in tarefasDaColuna"
      :key="tarefa.id"
      :tarefa="tarefa"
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
</style>