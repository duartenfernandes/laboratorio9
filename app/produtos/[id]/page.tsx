/*'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'
import { Product } from '@/models/interfaces'
import { API, fetcher } from '@/lib/fetcher'

export default function ProdutoPage() {
  const params = useParams<{ id: string }>()
  const { data, error, isLoading } = useSWR<Product>(
    API + '/products/' + params.id,
    fetcher
  )

  if (error) return <p className="p-4 text-red-600">Erro: {error.message}</p>
  if (isLoading || !data) return <p className="p-4">A carregar produto...</p>

  return (
    <main>
      <ProdutoDetalhe produto={data} />
      <Link href="/produtos" className="m-4 inline-block rounded bg-gray-200 px-3 py-1">
        Voltar à lista
      </Link>
    </main>
  )
}*/
'use client'

import { Suspense } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'
import { Product } from '@/models/interfaces'
import { API, fetcher } from '@/lib/fetcher'

function ProdutoConteudo() {
  const params = useParams<{ id: string }>()
  const { data, error, isLoading } = useSWR<Product>(
    API + '/products/' + params.id,
    fetcher
  )

  if (error) return <p className="p-4 text-red-600">Erro: {error.message}</p>
  if (isLoading || !data) return <p className="p-4">A carregar produto...</p>

  return (
    <>
      <ProdutoDetalhe produto={data} />
      <Link href="/produtos" className="m-4 inline-block rounded bg-gray-200 px-3 py-1">
        Voltar à lista
      </Link>
    </>
  )
}

export default function ProdutoPage() {
  return (
    <main>
      <Suspense fallback={<p className="p-4">A carregar...</p>}>
        <ProdutoConteudo />
      </Suspense>
    </main>
  )
}