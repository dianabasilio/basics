// ─── shared ───────────────────────────────────────────────────────────────────

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899']

const s = {
  section: {
    backgroundColor: '#111',
    color: '#fff',
    borderRadius: 12,
    padding: '32px 24px',
    marginTop: 40,
    maxWidth: 560,
    fontFamily: 'monospace',
  } as React.CSSProperties,
  h2: { margin: '0 0 4px', fontSize: 20 } as React.CSSProperties,
  subtitle: { color: '#71717a', fontSize: 13, margin: '0 0 24px' } as React.CSSProperties,
  divider: { borderColor: '#27272a', margin: '28px 0' } as React.CSSProperties,
  codeBlock: {
    backgroundColor: '#27272a',
    borderRadius: 6,
    padding: '6px 10px',
    fontSize: 12,
    color: '#a1a1aa',
  } as React.CSSProperties,
  note: {
    marginTop: 28,
    backgroundColor: '#27272a',
    borderRadius: 8,
    padding: '12px 16px',
    fontSize: 12,
    color: '#a1a1aa',
    lineHeight: 1.8,
  } as React.CSSProperties,
}

function Box({ bg, label }: { bg: string; label: string }) {
  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 6,
        backgroundColor: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
        flexShrink: 0,
      }}
    >
      {label}
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{ margin: '0 0 16px', fontSize: 15, color: '#60a5fa', borderBottom: '1px solid #27272a', paddingBottom: 8 }}>
      {children}
    </h3>
  )
}

// ─── 1. justify-content ───────────────────────────────────────────────────────

const JUSTIFY_VALUES = [
  { value: 'flex-start',   description: 'Default. Items pegados al inicio.' },
  { value: 'flex-end',     description: 'Items pegados al final.' },
  { value: 'center',       description: 'Items centrados.' },
  { value: 'space-between',description: 'Espacio igual entre items. Sin espacio en los bordes.' },
  { value: 'space-around', description: 'Espacio igual alrededor de cada item. Bordes = mitad.' },
  { value: 'space-evenly', description: 'Espacio exactamente igual entre items Y bordes.' },
]

function JustifyRow({ justifyContent }: { justifyContent: string }) {
  return (
    <div style={{ display: 'flex', justifyContent, backgroundColor: '#1e1e1e', borderRadius: 8, padding: '10px 12px' }}>
      {COLORS.map((bg, i) => <Box key={i} bg={bg} label={String(i + 1)} />)}
    </div>
  )
}

// ─── 2. flex-direction ────────────────────────────────────────────────────────

const DIRECTION_VALUES = [
  {
    value: 'row',
    description: 'Default. Items en fila, de izquierda a derecha.',
    axis: 'horizontal →',
  },
  {
    value: 'row-reverse',
    description: 'Fila invertida, de derecha a izquierda.',
    axis: 'horizontal ←',
  },
  {
    value: 'column',
    description: 'Items en columna, de arriba a abajo.',
    axis: 'vertical ↓',
  },
  {
    value: 'column-reverse',
    description: 'Columna invertida, de abajo a arriba.',
    axis: 'vertical ↑',
  },
]

function DirectionDemo({ flexDirection }: { flexDirection: string }) {
  const isColumn = flexDirection.startsWith('column')
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: flexDirection as any,
        backgroundColor: '#1e1e1e',
        borderRadius: 8,
        padding: '10px 12px',
        gap: 6,
        minHeight: isColumn ? 140 : undefined,
      }}
    >
      {COLORS.map((bg, i) => <Box key={i} bg={bg} label={String(i + 1)} />)}
    </div>
  )
}

// ─── 3. align-items ───────────────────────────────────────────────────────────

const ALIGN_VALUES = [
  { value: 'flex-start', description: 'Items al inicio del eje cruzado (arriba en row).' },
  { value: 'flex-end',   description: 'Items al final del eje cruzado (abajo en row).' },
  { value: 'center',     description: 'Items centrados verticalmente.' },
  { value: 'stretch',    description: 'Default. Items se estiran para llenar el contenedor.' },
  { value: 'baseline',   description: 'Items alineados por la línea base del texto.' },
]

function AlignRow({ alignItems }: { alignItems: string }) {
  const heights = [30, 50, 40]
  return (
    <div
      style={{
        display: 'flex',
        alignItems,
        backgroundColor: '#1e1e1e',
        borderRadius: 8,
        padding: '10px 12px',
        gap: 6,
        height: 80,
      }}
    >
      {COLORS.map((bg, i) => (
        <div
          key={i}
          style={{
            width: 40,
            height: alignItems === 'stretch' ? undefined : heights[i],
            borderRadius: 6,
            backgroundColor: bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 14,
            flexShrink: 0,
          }}
        >
          {i + 1}
        </div>
      ))}
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function JustifyContentGuide() {
  return (
    <section style={s.section}>

      {/* Header */}
      <h2 style={s.h2}>Flexbox — guía visual</h2>
      <p style={s.subtitle}>
        El <strong style={{ color: '#d4d4d8' }}>eje principal</strong> lo define{' '}
        <code>flex-direction</code>. Los otros dos ejes controlan distribución y alineación.
      </p>

      {/* ── 1. flex-direction ── */}
      <SectionTitle>1. flex-direction — ¿en qué dirección van los items?</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {DIRECTION_VALUES.map(({ value, description, axis }) => (
          <div key={value} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <code style={{ color: '#facc15', fontSize: 13 }}>{value}</code>
              <span style={{ color: '#71717a', fontSize: 12 }}>{description}</span>
            </div>
            <div style={s.codeBlock}>
              <span style={{ color: '#c084fc' }}>flex-direction</span>:{' '}
              <span style={{ color: '#4ade80' }}>{value}</span>;
              {'   '}
              <span style={{ color: '#52525b' }}>/* eje principal: {axis} */</span>
            </div>
            <DirectionDemo flexDirection={value} />
          </div>
        ))}
      </div>

      <hr style={s.divider} />

      {/* ── 2. justify-content ── */}
      <SectionTitle>2. justify-content — distribución en el eje principal →</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {JUSTIFY_VALUES.map(({ value, description }) => (
          <div key={value} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <code style={{ color: '#facc15', fontSize: 13 }}>{value}</code>
              <span style={{ color: '#71717a', fontSize: 12 }}>{description}</span>
            </div>
            <div style={s.codeBlock}>
              <span style={{ color: '#c084fc' }}>justify-content</span>:{' '}
              <span style={{ color: '#4ade80' }}>{value}</span>;
            </div>
            <JustifyRow justifyContent={value} />
          </div>
        ))}
      </div>

      <div style={s.note}>
        <p style={{ margin: '0 0 6px', color: '#d4d4d8', fontWeight: 'bold' }}>Los tres más confusos:</p>
        <p style={{ margin: 0 }}><span style={{ color: '#facc15' }}>space-between</span>{'  →  '}[1]____[2]____[3]{'   '}sin espacio en bordes</p>
        <p style={{ margin: 0 }}><span style={{ color: '#facc15' }}>space-around{'  '}</span>{'  →  '}_[1]__[2]__[3]_{'   '}bordes = mitad</p>
        <p style={{ margin: 0 }}><span style={{ color: '#facc15' }}>space-evenly{'  '}</span>{'  →  '}_[1]___[2]___[3]_{'  '}todos iguales</p>
      </div>

      <hr style={s.divider} />

      {/* ── 3. align-items ── */}
      <SectionTitle>3. align-items — alineación en el eje cruzado ↕</SectionTitle>
      <p style={{ color: '#71717a', fontSize: 12, margin: '-8px 0 16px' }}>
        Con <code>flex-direction: row</code>, el eje cruzado es <strong style={{ color: '#d4d4d8' }}>vertical</strong>.
        Las cajas tienen alturas distintas para que se note la diferencia.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {ALIGN_VALUES.map(({ value, description }) => (
          <div key={value} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <code style={{ color: '#facc15', fontSize: 13 }}>{value}</code>
              <span style={{ color: '#71717a', fontSize: 12 }}>{description}</span>
            </div>
            <div style={s.codeBlock}>
              <span style={{ color: '#c084fc' }}>align-items</span>:{' '}
              <span style={{ color: '#4ade80' }}>{value}</span>;
            </div>
            <AlignRow alignItems={value} />
          </div>
        ))}
      </div>

      {/* ── Resumen final ── */}
      <div style={{ ...s.note, marginTop: 28 }}>
        <p style={{ margin: '0 0 8px', color: '#d4d4d8', fontWeight: 'bold' }}>Regla de oro:</p>
        <p style={{ margin: 0 }}><span style={{ color: '#60a5fa' }}>flex-direction</span>{'  '}→ define el eje principal</p>
        <p style={{ margin: 0 }}><span style={{ color: '#facc15' }}>justify-content</span> → distribuye en el eje <em>principal</em></p>
        <p style={{ margin: 0 }}><span style={{ color: '#f472b6' }}>align-items</span>{'     '}→ alinea en el eje <em>cruzado</em></p>
        <p style={{ margin: '8px 0 0', color: '#52525b' }}>
          Si cambias flex-direction a column, justify-content pasa a ser vertical y align-items horizontal.
        </p>
      </div>

    </section>
  )
}
