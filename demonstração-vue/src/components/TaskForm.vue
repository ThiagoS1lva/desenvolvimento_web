<script setup lang="ts">
import { ref } from 'vue'
import type { Tarefa } from '../tipos'

// Emite os dados preenchidos; quem cria o id/data é o App
const emit = defineEmits<{
  adicionar: [tarefa: Pick<Tarefa, 'titulo' | 'descricao' | 'status' | 'etiqueta'>]
}>()

const COLUNAS_OPCOES = [
  { id: 'a-fazer', titulo: 'A Fazer' },
  { id: 'fazendo', titulo: 'Fazendo' },
  { id: 'concluido', titulo: 'Concluído' },
]

const ETIQUETAS_OPCOES = ['estudo', 'design', 'trabalho', 'escola', 'pessoal']

// v-model: liga cada input diretamente a um dado reativo, sem eventos manuais
const titulo = ref('')
const descricao = ref('')
const status = ref<Tarefa['status']>('a-fazer')
const etiqueta = ref('')

function enviar() {
  const valor = titulo.value.trim()
  if (!valor) return

  emit('adicionar', {
    titulo: valor,
    descricao: descricao.value.trim(),
    status: status.value,
    etiqueta: etiqueta.value,
  })

  titulo.value = ''
  descricao.value = ''
  etiqueta.value = ''
}
</script>

<template>
  <form class="formulario" aria-label="Nova tarefa" @submit.prevent="enviar">
    <label class="campo">
      <span class="campo-rotulo">Título</span>
      <input v-model="titulo" type="text" placeholder="O que precisa ser feito?" autocomplete="off" />
    </label>

    <label class="campo">
      <span class="campo-rotulo">Descrição</span>
      <input v-model="descricao" type="text" placeholder="Detalhes opcionais" autocomplete="off" />
    </label>

    <label class="campo">
      <span class="campo-rotulo">Coluna</span>
      <select v-model="status">
        <option v-for="opcao in COLUNAS_OPCOES" :key="opcao.id" :value="opcao.id">
          {{ opcao.titulo }}
        </option>
      </select>
    </label>

    <label class="campo">
      <span class="campo-rotulo">Etiqueta</span>
      <select v-model="etiqueta">
        <option value="">Sem etiqueta</option>
        <option v-for="opcao in ETIQUETAS_OPCOES" :key="opcao" :value="opcao">
          {{ opcao }}
        </option>
      </select>
    </label>

    <button class="botao-adicionar" type="submit">Adicionar</button>
  </form>
</template>

<style scoped>
.formulario {
  display: grid;
  grid-template-columns: 1fr 1fr auto auto auto;
  gap: 12px;
  width: min(1080px, calc(100% - 32px));
  margin: 0 auto 20px;
  padding: 16px;
  align-items: end;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.campo-rotulo {
  font-size: 12px;
  color: var(--muted);
}

.campo input,
.campo select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: #fbfcfc;
  color: var(--ink);
}

.campo input:focus,
.campo select:focus {
  outline: 2px solid var(--teal);
  outline-offset: 1px;
}

.botao-adicionar {
  padding: 9px 18px;
  border: 0;
  border-radius: 6px;
  color: #fff;
  background: var(--teal);
  font-weight: 600;
}

.botao-adicionar:hover {
  background: var(--teal-dark);
}

@media (max-width: 820px) {
  .formulario {
    grid-template-columns: 1fr 1fr;
  }

  .botao-adicionar {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .formulario {
    grid-template-columns: 1fr;
  }
}
</style>