import Image from 'next/image'
import { Product } from '@/models/interfaces'
import { API } from '@/lib/fetcher'

export default function ProdutoDetalhe({ produto }: { produto: Product }) {
  return (
    <article className="m-4 rounded-xl bg-white p-6 shadow-md">
      <Image
        src={API + produto.image}
        alt={produto.title}
        width={240}
        height={240}
        className="h-60 w-60 object-contain"
      />
      <h2 className="mt-4 text-2xl font-bold">{produto.title}</h2>
      <p className="text-gray-500">{produto.category}</p>
      <p className="mt-2">{produto.description}</p>
      <p className="mt-2 text-xl font-bold">{Number(produto.price).toFixed(2)} €</p>
      <p className="mt-2">
        Avaliação: {produto.rating.rate} ({produto.rating.count} votos)
      </p>
    </article>
  )
}