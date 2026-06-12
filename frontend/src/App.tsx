import { Routes, Route } from 'react-router-dom'
import CharacterList from './pages/CharacterList'
import CharacterDetail from './pages/CharacterDetail'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CharacterList />} />
      <Route path="/characters/:id" element={<CharacterDetail />} />
    </Routes>
  )
}
