import { Search, Heart } from 'lucide-react'

export default function EmptyState({ favoritesOnly, onReset }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{favoritesOnly ? <Heart size={24} /> : <Search size={24} />}</div>
      <h3>{favoritesOnly ? 'Belum ada produk favorit' : 'Produk tidak ditemukan'}</h3>
      <p>{favoritesOnly ? 'Tekan ikon hati pada produk untuk menyimpannya di sini.' : 'Coba kata kunci atau kategori yang berbeda.'}</p>
      <button onClick={onReset}>Tampilkan semua produk</button>
    </div>
  )
}