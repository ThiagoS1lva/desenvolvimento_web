<script setup lang="ts">
</script>

<template>
  <header class="cabecalho">
    <h1>Kanban</h1>
    <p>Organize suas tarefas arrastando os cards entre as colunas</p>
  </header>

  <main class="quadro" aria-label="Quadro de tarefas">
    <section class="coluna" aria-label="Tarefas a fazer">
      <h2 class="coluna-titulo">A Fazer</h2>
    </section>
    <section class="coluna" aria-label="Tarefas em andamento">
      <h2 class="coluna-titulo">Fazendo</h2>
    </section>
    <section class="coluna" aria-label="Tarefas concluídas">
      <h2 class="coluna-titulo">Concluído</h2>
    </section>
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

.coluna {
  display: flex;
  flex-direction: column;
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
  background: var(--teal);
}

.coluna:nth-child(2) .coluna-titulo::before {
  background: #e8a33d;
}

.coluna:nth-child(3) .coluna-titulo::before {
  background: #4caf7d;
}
</style>