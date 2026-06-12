import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
})

export type Character = {
  id: number
  external_id: number
  name: string
  status: string
  species: string
  type: string
  gender: string
  origin: string
  location: string
  image: string
}

export type PaginatedResponse = {
  data: Character[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export type CharacterFilters = {
  name?: string
  status?: string
  species?: string
  gender?: string
  page?: number
  per_page?: number
}

export const getCharacters = async (filters: CharacterFilters = {}): Promise<PaginatedResponse> => {
  const { data } = await api.get('/characters', { params: filters })
  return data
}

export const getCharacter = async (id: number): Promise<Character> => {
  const { data } = await api.get(`/characters/${id}`)
  return data
}

export default api
