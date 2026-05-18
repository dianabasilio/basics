const ITEMS = ['#3b82f6', '#8b5cf6', '#ec4899']

const VALUES = [
  {
    value: 'flex-start',
    tailwind: 'justify-start',
    description: 'Default. Items pegados al inicio (izquierda en row).',
  },
  {
    value: 'flex-end',
    tailwind: 'justify-end',
    description: 'Items pegados al final (derecha en row).',
  },
  {
    value: 'center',
    tailwind: 'justify-center',
    description: 'Items centrados en el eje principal.',
  },
  {
    value: 'space-between',
    tailwind: 'justify-between',
    description: 'Espacio igual entre items. Primero y último tocan los bordes.',
  },
  {
    value: 'space-around',
    tailwind: 'justify-around',
    description: 'Espacio igual alrededor de cada item. Los bordes tienen la mitad del espacio.',
  },
  {
    value: 'space-evenly',
    tailwind: 'justify-evenly',
    description: 'Espacio exactamente igual entre items Y bordes.',
  },
]

function FlexRow({ tailwind }: { tailwind: string }) {
  return (
    <div className={`flex ${tailwind} bg-zinc-900 rounded-lg p-3`}>
      {ITEMS.map((color, i) => (
        <div
          key={i}
          className="w-10 h-10 rounded-md flex items-center justify-center text-white text-xs font-bold"
          style={{ backgroundColor: color }}
        >
          {i + 1}
        </div>
      ))}
    </div>
  )
}

export default function JustifyContentDemo() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white py-12 px-6">
      <div className="max-w-2xl mx-auto space-y-10">

        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Flexbox — <code className="text-blue-400">justify-content</code></h1>
          <p className="text-zinc-400 text-sm">
            Controla cómo se distribuyen los items a lo largo del <strong className="text-zinc-200">eje principal</strong>.
            Con <code>flex-direction: row</code> (default), ese eje es horizontal.
          </p>
          <div className="bg-zinc-800 rounded-lg p-3 text-sm font-mono text-zinc-300 space-y-1">
            <p><span className="text-purple-400">display</span>: <span className="text-green-400">flex</span>;</p>
            <p><span className="text-purple-400">justify-content</span>: <span className="text-yellow-400">???</span>; <span className="text-zinc-500">/* eje horizontal → */</span></p>
            <p><span className="text-purple-400">align-items</span>: <span className="text-zinc-500">...;</span> <span className="text-zinc-500">/* eje vertical ↕ */</span></p>
          </div>
        </div>

        <div className="space-y-6">
          {VALUES.map(({ value, tailwind, description }) => (
            <div key={value} className="space-y-2">
              <div className="flex items-baseline gap-3">
                <code className="text-yellow-400 font-mono font-bold">{value}</code>
                <span className="text-zinc-400 text-sm">{description}</span>
              </div>

              <div className="bg-zinc-800 rounded px-3 py-1.5 font-mono text-sm">
                <span className="text-purple-400">justify-content</span>
                {': '}
                <span className="text-green-400">{value}</span>
                {';'}
                {'  '}
                <span className="text-zinc-600 text-xs">/* Tailwind: {tailwind} */</span>
              </div>

              <FlexRow tailwind={tailwind} />
            </div>
          ))}
        </div>

        <div className="bg-zinc-800 rounded-xl p-4 space-y-2 text-sm">
          <p className="font-semibold text-zinc-200">Regla de oro para no confundirlos:</p>
          <div className="space-y-1 text-zinc-400 font-mono text-xs">
            <p><span className="text-yellow-400">space-between</span>  →  [1]____[2]____[3]   bordes sin espacio</p>
            <p><span className="text-yellow-400">space-around  </span>  →  _[1]__[2]__[3]_    bordes con mitad</p>
            <p><span className="text-yellow-400">space-evenly  </span>  →  _[1]___[2]___[3]_  bordes iguales</p>
          </div>
        </div>

      </div>
    </div>
  )
}
