'use client'

import { useState, useEffect } from 'react'

const MIN = 0
const MAX = 10
const CHAVE = 'contador'

function corDoValor(valor: number) {
  if (valor <= 3) return 'red'
  if (valor <= 7) return 'gold'
  return 'green'
}

export default function Contador() {
  const [valor, setValor] = useState(0)
  const [historico, setHistorico] = useState<number[]>([0])
  const [carregado, setCarregado] = useState(false)

  // Ler do localStorage ao abrir a página
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CHAVE)
      if (guardado) {
        const dados = JSON.parse(guardado)
        setValor(dados.valor)
        setHistorico(dados.historico)
      }
    } catch {
      // se os dados estiverem inválidos, começa do zero
    }
    setCarregado(true)
  }, [])

  // Guardar no localStorage sempre que algo muda
  useEffect(() => {
    if (carregado) {
      localStorage.setItem(CHAVE, JSON.stringify({ valor, historico }))
    }
  }, [valor, historico, carregado])

  function alterar(novoValor: number) {
    const limitado = Math.min(MAX, Math.max(MIN, novoValor))
    if (limitado === valor) return
    setValor(limitado)
    setHistorico([...historico, limitado])
  }

  return (
    <div>
      <p style={{ fontSize: '4rem', color: corDoValor(valor) }}>{valor}</p>

      <button onClick={() => alterar(valor + 1)} disabled={valor >= MAX}>
        Incrementar
      </button>
      <button onClick={() => alterar(valor - 1)} disabled={valor <= MIN}>
        Decrementar
      </button>
      <button onClick={() => alterar(0)}>Reset</button>

      <h2>Valores por que passou</h2>
      <ul>
        {historico.map((v, i) => (
          <li key={i}>{v}</li>
        ))}
      </ul>
    </div>
  )
}