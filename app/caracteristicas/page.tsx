'use client'

import { useState } from 'react'

export default function Caracteristicas() {

    const caracteristicas = [
        'JSX, sintaxe que mistura HTML e JS.',
        'Componentes, funções que retornam JSX.',
        'Componentes Reutilizáveis e Modulares.',
        'Roteamento Automático e APIs.',
        'Hooks: useState, useEffect e useSWR.',
        'Renderização Rápida e SEO Friendly.',
        'TypeScript Seguro e Escalável.',
        'Comunidade Ativa e Popularidade.'
    ]

    const [selecionada, setSelecionada] = useState<number | null>(null)

    return (
        <div>
            <h2>Características do React e Next.js</h2>

            <ul>
                {caracteristicas.map((item, index) => (
                    <li
                        key={index}
                        onClick={() => setSelecionada(index)}
                        className={`cursor-pointer p-1 rounded ${selecionada === index ? 'bg-blue-400 font-bold' : ''}`}
                    >
                        {item}
                    </li>
                ))}
            </ul>

            {selecionada !== null && (
                <p className="mt-3">Selecionaste: {caracteristicas[selecionada]}</p>
            )}
        </div>
    )
}