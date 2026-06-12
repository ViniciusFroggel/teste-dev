import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getCharacter } from '../services/rickAndMortyApi'

export default function CharacterDetail() {
  const { id } = useParams<{ id: string }>()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['character', id],
    queryFn: () => getCharacter(Number(id)),
    enabled: !!id,
  })

  const badgeStyle = (status: string) => {
    if (status === 'Alive') return { background: '#00f593', color: '#000' }
    if (status === 'Dead') return { background: '#ff4757', color: '#fff' }
    return { background: '#747d8c', color: '#fff' }
  }

  const statusLabel = (status: string) => {
    if (status === 'Alive') return 'VIVO'
    if (status === 'Dead') return 'MORTO'
    return 'DESCONHECIDO'
  }

  const genderLabel = (gender: string) => {
    if (gender === 'Male') return 'Masculino'
    if (gender === 'Female') return 'Feminino'
    if (gender === 'Genderless') return 'Sem Gênero'
    return 'Desconhecido'
  }

  if (isLoading) return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: "'Bangers', cursive", fontSize: '36px', color: '#ffe600', letterSpacing: '4px', textShadow: '3px 3px 0 #000' }}>
        CARREGANDO...
      </div>
    </div>
  )

  if (isError || !data) return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: "'Bangers', cursive", fontSize: '28px', color: '#ff4757', letterSpacing: '2px' }}>
        PERSONAGEM NÃO ENCONTRADO!
      </div>
    </div>
  )

  const fields = [
    { label: 'STATUS', value: data.status, badge: true },
    { label: 'ESPÉCIE', value: data.species, badge: false },
    { label: 'GÊNERO', value: genderLabel(data.gender), badge: false },
    { label: 'TIPO', value: data.type || '-', badge: false },
    { label: 'ORIGEM', value: data.origin, badge: false },
    { label: 'LOCALIZAÇÃO', value: data.location, badge: false },
  ]

  return (
    <div style={{
      background: '#1a1a2e',
      minHeight: '100vh',
      padding: '24px',
      backgroundImage: 'radial-gradient(circle, #ffffff12 1px, transparent 1px)',
      backgroundSize: '10px 10px',
      fontFamily: "'Comic Neue', cursive",
    }}>
      <Link to="/" style={{
        display: 'inline-block',
        marginBottom: '20px',
        background: '#ffe600',
        border: '3px solid #000',
        borderRadius: '6px',
        padding: '6px 16px',
        fontFamily: "'Bangers', cursive",
        fontSize: '16px',
        letterSpacing: '1px',
        color: '#000',
        boxShadow: '3px 3px 0 #000',
        textDecoration: 'none',
      }}>← VOLTAR</Link>

      <div style={{
        maxWidth: '520px',
        margin: '0 auto',
        background: '#fff',
        border: '4px solid #000',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '8px 8px 0 #000',
      }}>
        <div style={{ position: 'relative' }}>
          <img src={data.image} alt={data.name} style={{ width: '100%', display: 'block', borderBottom: '4px solid #000' }} />
          <div style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px',
            background: '#ffe600',
            border: '3px solid #000',
            borderRadius: '8px',
            padding: '4px 14px',
            fontFamily: "'Bangers', cursive",
            fontSize: '28px',
            letterSpacing: '2px',
            color: '#000',
            boxShadow: '4px 4px 0 #000',
          }}>
            {data.name}
          </div>
        </div>

        <div style={{ padding: '20px' }}>
          {fields.map(f => (
            <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '2px dashed #000' }}>
              <span style={{ fontFamily: "'Bangers', cursive", fontSize: '16px', letterSpacing: '1px', color: '#555' }}>{f.label}</span>
              {f.badge ? (
                <span style={{ padding: '3px 12px', border: '2px solid #000', borderRadius: '4px', fontFamily: "'Bangers', cursive", fontSize: '15px', letterSpacing: '1px', ...badgeStyle(f.value) }}>
                  {statusLabel(f.value)}
                </span>
              ) : (
                <span style={{ fontFamily: "'Comic Neue', cursive", fontWeight: 700, fontSize: '14px', color: '#000', textAlign: 'right', maxWidth: '60%' }}>
                  {f.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}