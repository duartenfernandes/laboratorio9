'use client'

import { useState } from 'react'

export default function InputTexto() {
  const [texto, setTexto] = useState('')

  return (
    <section>
      <h2>Input de texto</h2>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escreva algo..."
      />
      <p>Texto digitado: {texto}</p>
    </section>
  )
}