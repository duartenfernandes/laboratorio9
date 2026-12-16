import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/models/interfaces'
import { API } from '@/lib/fetcher'

type Props = {
  produto: Product
  onAdd?: () => void
  onRemove?: () => void
}

export default function ProdutoCard({ produto, onAdd, onRemove }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center gap-2">
      <Image
        src={API + produto.image}
        alt={produto.title}
        width={160}
        height={160}
        className="h-40 w-40 object-contain"
      />
      <h3 className="text-lg font-semibold text-center">{produto.title}</h3>
      <p className="font-bold">{Number(produto.price).toFixed(2)} €</p>

      <div className="flex gap-2">
        <Link
          href={'/produtos/' + produto.id}
          className="rounded bg-gray-200 px-3 py-1"
        >
          +info
        </Link>
        {onAdd && (
          <button onClick={onAdd} className="rounded bg-blue-600 text-white px-3 py-1">
            Adicionar
          </button>
        )}
        {onRemove && (
          <button onClick={onRemove} className="rounded bg-red-600 text-white px-3 py-1">
            Remover
          </button>
        )}
      </div>
    </div>
  )
}