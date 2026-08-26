<script setup lang="ts">
import KanbanColumn from './components/KanbanColumn.vue'

const COLUNAS = [
  { id: 'a-fazer', titulo: 'A Fazer', cor: 'var(--teal)' },
  { id: 'fazendo', titulo: 'Fazendo', cor: '#e8a33d' },
  { id: 'concluido', titulo: 'Concluído', cor: '#4caf7d' },
]
</script>

<template>
  <header class="cabecalho">
    <h1>Kanban</h1>
    <p>Organize suas tarefas arrastando os cards entre as colunas</p>
  </header>

  <main class="quadro" aria-label="Quadro de tarefas">
    <!-- v-for + :key: a chave única permite ao Vue reordenar os elementos com eficiência -->
    <KanbanColumn
      v-for="coluna in COLUNAS"
      :key="coluna.id"
      :titulo="coluna.titulo"
      :cor="coluna.cor"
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
</style>