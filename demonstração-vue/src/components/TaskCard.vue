<script setup lang="ts">
import { computed } from 'vue'
import type { Tarefa } from '../tipos'

const props = defineProps<{ tarefa: Tarefa }>()
const emit = defineEmits<{ excluir: [] }>()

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
</script>

<template>
  <article class="card">
    <div class="card-cabecalho">
      <h3 class="card-titulo">{{ tarefa.titulo }}</h3>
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