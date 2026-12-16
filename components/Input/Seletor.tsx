'use client'

import { useState } from 'react'

const CATEGORIAS = ['React', 'Next.js', 'TypeScript', 'Node.js', 'CSS']

export default function Seletor() {
  const [escolha, setEscolha] = useState(CATEGORIAS[0])

  return (
    <section>
      <h2>Seletor</h2>
      <select value={escolha} onChange={(e) => setEscolha(e.target.value)}>
        {CATEGORIAS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <p>Escolheu: {escolha}</p>
    </section>
  )
}