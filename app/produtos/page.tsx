'use client'

import { useState, useEffect } from 'react'
import useSWR from 'swr'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { Product } from '@/models/interfaces'
import { API, fetcher } from '@/lib/fetcher'

export default function ProdutosPage() {
  const { data, error, isLoading } = useSWR<Product[]>(API + '/products', fetcher)

  // pesquisa e ordenação
  const [search, setSearch] = useState('')
  const [ordem, setOrdem] = useState('nome-asc')
  const [filteredData, setFilteredData] = useState<Product[]>([])

  // carrinho
  const [cart, setCart] = useState<Product[]>([])
  const [carregado, setCarregado] = useState(false)

  // compra
  const [estudante, setEstudante] = useState(false)
  const [cupao, setCupao] = useState('')
  const [resposta, setResposta] = useState<unknown>(null)
  const [erroCompra, setErroCompra] = useState('')

  // --- Pesquisa + ordenação ---
  useEffect(() => {
    if (!data) return
    const termo = search.toLowerCase()
    const lista = data.filter((p) => p.title.toLowerCase().includes(termo))

    lista.sort((a, b) => {
      if (ordem === 'nome-asc') return a.title.localeCompare(b.title)
      if (ordem === 'nome-desc') return b.title.localeCompare(a.title)
      if (ordem === 'preco-asc') return Number(a.price) - Number(b.price)
      return Number(b.price) - Number(a.price)
    })

    setFilteredData(lista)
  }, [data, search, ordem])

  // --- Carrinho: ler do localStorage ao abrir ---
  useEffect(() => {
    try {
      const guardado = localStorage.getItem('cart')
      if (guardado) setCart(JSON.parse(guardado))
    } catch {
      // dados inválidos: começa vazio
    }
    setCarregado(true)
  }, [])

  // --- Carrinho: guardar sempre que muda ---
  useEffect(() => {
    if (carregado) {
      localStorage.setItem('cart', JSON.stringify(cart))
    }
  }, [cart, carregado])

  function adicionar(produto: Product) {
    setCart([...cart, produto])
  }

  function remover(indice: number) {
    setCart(cart.filter((_, i) => i !== indice))
  }

  const total = cart.reduce((soma, p) => soma + Number(p.price), 0)

  // --- Comprar ---
  function comprar() {
    setErroCompra('')
    setResposta(null)

    fetch(API + '/buy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        products: cart.map((p) => p.id),
        name: '',
        student: estudante,
        coupon: cupao,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(response.statusText)
        }
        return response.json()
      })
      .then((resultado) => {
        setResposta(resultado)
        setCart([])
      })
      .catch(() => {
        setErroCompra('Erro ao comprar')
      })
  }

  if (error) return <p className="p-4 text-red-600">Erro: {error.message}</p>
  if (isLoading) return <p className="p-4">A carregar produtos...</p>

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Produtos</h1>

      <div className="flex flex-wrap gap-4 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pesquisar por nome..."
          className="border rounded px-2 py-1"
        />
        <select
          value={ordem}
          onChange={(e) => setOrdem(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="nome-asc">Nome (A-Z)</option>
          <option value="nome-desc">Nome (Z-A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredData.map((p) => (
          <ProdutoCard key={p.id} produto={p} onAdd={() => adicionar(p)} />
        ))}
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">Carrinho</h2>
      {cart.length === 0 && <p>O carrinho está vazio.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cart.map((p, i) => (
          <ProdutoCard key={p.id + '-' + i} produto={p} onRemove={() => remover(i)} />
        ))}
      </div>

      <p className="mt-4 text-lg font-bold">Total: {total.toFixed(2)} €</p>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <label>
          <input
            type="checkbox"
            checked={estudante}
            onChange={(e) => setEstudante(e.target.checked)}
          />{' '}
          Estudante DEISI
        </label>
        <input
          type="text"
          value={cupao}
          onChange={(e) => setCupao(e.target.value)}
          placeholder="Cupão de desconto"
          className="border rounded px-2 py-1"
        />
        <button
          onClick={comprar}
          disabled={cart.length === 0}
          className="rounded bg-green-600 text-white px-4 py-1 disabled:opacity-50"
        >
          Comprar
        </button>
      </div>

      {erroCompra && <p className="mt-4 text-red-600">{erroCompra}</p>}
      {resposta !== null && (
        <pre className="mt-4 rounded bg-gray-100 p-4 whitespace-pre-wrap">
          {JSON.stringify(resposta, null, 2)}
        </pre>
      )}
    </main>
  )
}