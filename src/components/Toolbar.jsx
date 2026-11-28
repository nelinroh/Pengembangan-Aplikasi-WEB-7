import { Search, SlidersHorizontal, X } from 'lucide-react'

export default function Toolbar({ search, onSearch, category, onCategory, categories, count, showFavorites, onClearFavorites }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={18} />
        <input value={search} onChange={e => onSearch(e.target.value)} placeholder="Cari produk favorit..." aria-label="Cari produk" />
        {search && <button className="clear-search" onClick={() => onSearch('')} aria-label="Hapus pencarian"><X size={15} /></button>}
      </div>
      <div className="filter-wrap">
        <SlidersHorizontal size={16} />
        <select value={category} onChange={e => onCategory(e.target.value)} aria-label="Filter kategori">
          {categories.map(item => <option key={item} value={item}>{item === 'Semua' ? 'Semua kategori' : item}</option>)}
        </select>
      </div>
      <div className="results-label">{count} produk</div>
      {showFavorites && <button className="text-action" onClick={onClearFavorites}>Lihat semua produk</button>}
    </div>
  )
}