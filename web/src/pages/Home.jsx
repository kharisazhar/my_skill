import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listContents, getCategories } from '../api/contents'
import SearchBar from '../components/SearchBar'
import CategoryChip from '../components/CategoryChip'
import ContentCard from '../components/ContentCard'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'

function firstName(name = '') {
  return name.trim().split(/\s+/)[0] || 'Sobat'
}

export default function Home() {
  const { user } = useAuth()

  const [categories, setCategories] = useState(['Semua'])
  const [category, setCategory] = useState('Semua')

  const [query, setQuery] = useState('') // live input value
  const [debouncedQuery, setDebouncedQuery] = useState('') // applied to fetch

  const [items, setItems] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch categories once on mount.
  useEffect(() => {
    let active = true
    getCategories()
      .then((data) => {
        if (active && Array.isArray(data?.categories) && data.categories.length) {
          setCategories(data.categories)
        }
      })
      .catch(() => {
        // Fall back to the default chips already in state.
      })
    return () => {
      active = false
    }
  }, [])

  // Debounce the search input (~300ms) into debouncedQuery.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 300)
    return () => clearTimeout(t)
  }, [query])

  // Re-fetch contents whenever the applied query or category changes.
  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    listContents({ q: debouncedQuery, category })
      .then((data) => {
        if (!active) return
        setItems(Array.isArray(data?.items) ? data.items : [])
        setCount(typeof data?.count === 'number' ? data.count : data?.items?.length || 0)
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Gagal memuat konten.')
        setItems([])
        setCount(0)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [debouncedQuery, category])

  return (
    <div className="container page stack stack-6">
      <div className="stack stack-5">
        <div className="greeting stack stack-1">
          <p className="eyebrow">My Skill</p>
          <h1 className="greeting__hi">Halo, {firstName(user?.name)} 👋</h1>
          <p className="greeting__sub">
            Temukan artikel dan video keterampilan untuk mengasah skill kamu.
          </p>
        </div>

        <SearchBar value={query} onChange={setQuery} />

        <div className="chips" role="group" aria-label="Filter kategori">
          {categories.map((cat) => (
            <CategoryChip
              key={cat}
              label={cat}
              selected={category === cat}
              onClick={() => setCategory(cat)}
            />
          ))}
        </div>
      </div>

      <div className="stack stack-4">
        <div className="section-head">
          <h2>
            {category === 'Semua' ? 'Semua Konten' : `Kategori ${category}`}
          </h2>
          {!loading && !error && (
            <span className="result-count">{count} konten</span>
          )}
        </div>

        {error && <div className="alert-error">{error}</div>}

        {loading ? (
          <Loader label="Memuat konten…" />
        ) : items.length === 0 && !error ? (
          <EmptyState
            title="Konten tidak ditemukan"
            message={
              debouncedQuery
                ? `Tidak ada hasil untuk "${debouncedQuery}". Coba kata kunci lain atau ganti kategori.`
                : 'Belum ada konten pada kategori ini.'
            }
          />
        ) : (
          <div className="content-grid">
            {items.map((content) => (
              <ContentCard key={content._id} content={content} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
