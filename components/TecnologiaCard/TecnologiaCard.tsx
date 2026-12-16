import Image from 'next/image'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

export type Tecnologia = {
  title: string
  description: string
  image: string
  rating: number
}

export default function TecnologiaCard({ tec }: { tec: Tecnologia }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
      <Image
        src={`/tecnologias/${tec.image}`}
        alt={`Logotipo ${tec.title}`}
        width={200}
        height={200}
      />
      <h3 className="text-lg font-semibold">{tec.title}</h3>
      <p className="text-sm text-gray-600">{tec.description}</p>
      <p className="text-yellow-500 text-xl">
        {'★'.repeat(tec.rating)}
        {'☆'.repeat(5 - tec.rating)}
      </p>
      <ContadorPersonalizado title={tec.title} />
    </div>
  )
} 