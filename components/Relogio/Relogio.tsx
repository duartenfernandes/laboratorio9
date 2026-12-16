'use client'

import { useState, useEffect } from 'react'

export default function Relogio() {
  const [hora, setHora] = useState('')

  useEffect(() => {
    const atualizar = () => setHora(new Date().toLocaleTimeString('pt-PT'))
    atualizar()
    const id = setInterval(atualizar, 1000)
    return () => clearInterval(id)
  }, [])

  return <span>{hora}</span>
}