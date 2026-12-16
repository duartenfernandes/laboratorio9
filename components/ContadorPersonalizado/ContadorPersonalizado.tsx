'use client'

import { useState, useEffect } from 'react'

type Props = { title: string }

export default function ContadorPersonalizado({ title }: Props) {
  const chave = 'likes:${title}'
  const [likes, setLikes] = useState(0)

  // Ler os likes guardados para este title
  useEffect(() => {
    const guardado = localStorage.getItem(chave)
    if (guardado) setLikes(Number(guardado))
  }, [chave])

  function gostar() {
    const novo = likes + 1
    setLikes(novo)
    localStorage.setItem(chave, String(novo))
  }

  return <button onClick={gostar}> Like ({likes})</button>
}