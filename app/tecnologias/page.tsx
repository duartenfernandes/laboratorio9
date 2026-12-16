/*import Image from 'next/image'
import tecnologias from '@/app/data/tecnologias.json'

export default function Tecnologias() {

    // Converte para um Array de objetos JS
    const lista = JSON.parse(JSON.stringify(tecnologias))

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Tecnologias Exploradas</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lista.map((tec: any) => (
                    <div
                        key={tec.title}
                        className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center gap-2"
                    >
                        <Image
                            src={`/tecnologias/${tec.image}`}
                            alt={`Logotipo ${tec.title}`}
                            width={200}
                            height={200}
                        />
                        <h3 className="text-lg font-semibold">{tec.title}</h3>
                        <p className="text-sm text-gray-600">{tec.description}</p>
                        <p className="text-yellow-500 text-xl">
                            {'★'.repeat(tec.rating)}{'☆'.repeat(5 - tec.rating)}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}*/
import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaCard, { Tecnologia } from '@/components/TecnologiaCard/TecnologiaCard'

export default function Tecnologias() {
  const lista: Tecnologia[] = tecnologias

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {lista.map((tec) => (
          <TecnologiaCard key={tec.title} tec={tec} />
        ))}
      </div>
    </div>
  )
}