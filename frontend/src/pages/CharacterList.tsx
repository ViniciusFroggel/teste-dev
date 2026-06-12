import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getCharacters } from '../services/rickAndMortyApi'
import type { CharacterFilters } from '../services/rickAndMortyApi'

export default function CharacterList() {
  const [filters, setFilters] = useState<CharacterFilters>({ page: 1 })

  const { data, isLoading, isError } = useQuery({
    queryKey: ['characters', filters],
    queryFn: () => getCharacters(filters),
  })

  const handleFilter = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value, page: 1 }))
  }

  const handlePage = (page: number) => {
    setFilters(prev => ({ ...prev, page }))
  }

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

  return (
    <div style={{
      background: '#1a1a2e',
      minHeight: '100vh',
      padding: '20px',
      backgroundImage: 'radial-gradient(circle, #ffffff12 1px, transparent 1px)',
      backgroundSize: '10px 10px',
      fontFamily: "'Comic Neue', cursive",
    }}>
      <div style={{
        display: 'inline-block',
        background: '#ffe600',
        border: '3px solid #000',
        borderRadius: '12px',
        padding: '8px 18px',
        fontFamily: "'Bangers', cursive",
        fontSize: '20px',
        letterSpacing: '2px',
        color: '#000',
        boxShadow: '4px 4px 0 #000',
        marginBottom: '20px',
        position: 'relative',
      }}>
         Enciclopédia Rick & Morty
        <span style={{ position: 'absolute', bottom: '-16px', left: '24px', width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: '14px solid #000' }} />
        <span style={{ position: 'absolute', bottom: '-11px', left: '25px', width: 0, height: 0, borderLeft: '7px solid transparent', borderRight: '7px solid transparent', borderTop: '12px solid #ffe600', zIndex: 1 }} />
      </div>

      <div style={{ background: '#00b4d8', border: '4px solid #000', borderRadius: '10px', padding: '14px 24px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '6px 6px 0 #000' }}>
        <div style={{ fontFamily: "'Bangers', cursive", fontSize: '36px', color: '#fff', textShadow: '3px 3px 0 #000', letterSpacing: '3px' }}>
          RICK <span style={{ color: '#ffe600' }}>&</span> MORTY
        </div>
        <div style={{ fontFamily: "'Bangers', cursive", fontSize: '16px', color: '#fff', letterSpacing: '1px', textShadow: '2px 2px 0 #000' }}>
          {data?.meta.total ?? 0} PERSONAGENS
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input name="name" placeholder="NOME..." onChange={handleFilter} style={{ background: '#ffe600', border: '3px solid #000', borderRadius: '6px', padding: '8px 14px', fontFamily: "'Comic Neue', cursive", fontWeight: 700, fontSize: '13px', color: '#000', boxShadow: '3px 3px 0 #000', outline: 'none', width: '140px' }} />
        <input name="species" placeholder="ESPÉCIE..." onChange={handleFilter} style={{ background: '#ff6b9d', border: '3px solid #000', borderRadius: '6px', padding: '8px 14px', fontFamily: "'Comic Neue', cursive", fontWeight: 700, fontSize: '13px', color: '#fff', boxShadow: '3px 3px 0 #000', outline: 'none', width: '140px' }} />
        <select name="status" onChange={handleFilter} style={{ background: '#ff6b6b', border: '3px solid #000', borderRadius: '6px', padding: '8px 14px', fontFamily: "'Bangers', cursive", fontSize: '15px', color: '#fff', boxShadow: '3px 3px 0 #000', letterSpacing: '1px', outline: 'none' }}>
          <option value="">TODOS OS STATUS</option>
          <option value="Alive">VIVO</option>
          <option value="Dead">MORTO</option>
          <option value="unknown">DESCONHECIDO</option>
        </select>
        <select name="gender" onChange={handleFilter} style={{ background: '#7c3aed', border: '3px solid #000', borderRadius: '6px', padding: '8px 14px', fontFamily: "'Bangers', cursive", fontSize: '15px', color: '#fff', boxShadow: '3px 3px 0 #000', letterSpacing: '1px', outline: 'none' }}>
          <option value="">TODOS OS GÊNEROS</option>
          <option value="Male">MASCULINO</option>
          <option value="Female">FEMININO</option>
          <option value="Genderless">SEM GÊNERO</option>
          <option value="unknown">DESCONHECIDO</option>
        </select>
      </div>

      {isLoading && <div style={{ fontFamily: "'Bangers', cursive", fontSize: '28px', color: '#ffe600', letterSpacing: '3px', textAlign: 'center', marginTop: '60px' }}>CARREGANDO...</div>}
      {isError && <div style={{ fontFamily: "'Bangers', cursive", fontSize: '24px', color: '#ff4757', letterSpacing: '2px', textAlign: 'center', marginTop: '60px' }}>ERRO AO CARREGAR!</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px', marginBottom: '24px' }}>
        {data?.data.map(character => (
          <Link to={`/characters/${character.external_id}`} key={character.id} style={{ textDecoration: 'none' }}>
            <div
              style={{ background: '#fff', border: '3px solid #000', borderRadius: '10px', overflow: 'hidden', boxShadow: '5px 5px 0 #000', transition: 'transform .15s, box-shadow .15s', cursor: 'pointer' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translate(-3px,-3px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '8px 8px 0 #000' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translate(0,0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '5px 5px 0 #000' }}
            >
              <img src={character.image} alt={character.name} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderBottom: '3px solid #000', display: 'block' }} />
              <div style={{ padding: '10px' }}>
                <div style={{ fontFamily: "'Bangers', cursive", fontSize: '16px', letterSpacing: '1px', color: '#000', lineHeight: 1.2 }}>{character.name}</div>
                <div style={{ fontSize: '11px', color: '#555', fontWeight: 700, marginTop: '2px' }}>{character.species}</div>
                <div style={{ display: 'inline-block', marginTop: '6px', padding: '2px 8px', border: '2px solid #000', borderRadius: '4px', fontFamily: "'Bangers', cursive", fontSize: '12px', letterSpacing: '1px', ...badgeStyle(character.status) }}>
                  {statusLabel(character.status)}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {data?.meta && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => handlePage((filters.page ?? 1) - 1)} disabled={(filters.page ?? 1) <= 1} style={{ background: (filters.page ?? 1) <= 1 ? '#555' : '#7c3aed', border: '3px solid #000', borderRadius: '6px', padding: '8px 20px', fontFamily: "'Bangers', cursive", fontSize: '18px', letterSpacing: '1px', color: '#fff', boxShadow: '4px 4px 0 #000', cursor: (filters.page ?? 1) <= 1 ? 'not-allowed' : 'pointer' }}>ANTERIOR</button>
          <span style={{ fontFamily: "'Bangers', cursive", fontSize: '22px', color: '#ffe600', letterSpacing: '2px', textShadow: '2px 2px 0 #000' }}>{data.meta.current_page} / {data.meta.last_page}</span>
          <button onClick={() => handlePage((filters.page ?? 1) + 1)} disabled={(filters.page ?? 1) >= data.meta.last_page} style={{ background: (filters.page ?? 1) >= data.meta.last_page ? '#555' : '#7c3aed', border: '3px solid #000', borderRadius: '6px', padding: '8px 20px', fontFamily: "'Bangers', cursive", fontSize: '18px', letterSpacing: '1px', color: '#fff', boxShadow: '4px 4px 0 #000', cursor: (filters.page ?? 1) >= data.meta.last_page ? 'not-allowed' : 'pointer' }}>PRÓXIMO</button>
        </div>
      )}
    </div>
  )
}