'use client'

import { useState } from 'react'

type Tarefa = { id: number; texto: string }

export default function ListaTarefas() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [nova, setNova] = useState('')
  const [editandoId, setEditandoId] = useState<number | null>(null)
  const [textoEdicao, setTextoEdicao] = useState('')

  function adicionar() {
    if (!nova.trim()) return
    setTarefas([...tarefas, { id: Date.now(), texto: nova.trim() }])
    setNova('')
  }

  function apagar(id: number) {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  function comecarEdicao(t: Tarefa) {
    setEditandoId(t.id)
    setTextoEdicao(t.texto)
  }

  function guardarEdicao(id: number) {
    if (!textoEdicao.trim()) return
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, texto: textoEdicao.trim() } : t)))
    setEditandoId(null)
  }

  return (
    <section>
      <h2>Lista de tarefas</h2>
      <input
        type="text"
        value={nova}
        onChange={(e) => setNova(e.target.value)}
        placeholder="Nova tarefa"
      />
      <button onClick={adicionar}>Inserir</button>

      <ul>
        {tarefas.map((t) => (
          <li key={t.id}>
            {editandoId === t.id ? (
              <>
                <input
                  type="text"
                  value={textoEdicao}
                  onChange={(e) => setTextoEdicao(e.target.value)}
                />
                <button onClick={() => guardarEdicao(t.id)}>Guardar</button>
                <button onClick={() => setEditandoId(null)}>Cancelar</button>
              </>
            ) : (
              <>
                {t.texto}{' '}
                <button onClick={() => comecarEdicao(t)}>Editar</button>
                <button onClick={() => apagar(t.id)}>Apagar</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}