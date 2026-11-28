import { ShoppingBag, Heart } from 'lucide-react'

export default function Header({ cartCount, favoriteCount, onShowFavorites, showFavorites }) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Petal Market beranda">
        <span className="brand-mark">p.</span>
        <span>petal<span className="brand-light">market</span></span>
      </a>
      <nav className="nav-actions" aria-label="Navigasi utama">
        <button className={`nav-link ${showFavorites ? 'active' : ''}`} onClick={onShowFavorites}>
          <Heart size={17} /> Favorit <span className="nav-count">{favoriteCount}</span>
        </button>
        <div className="cart-pill"><ShoppingBag size={17} /><span>Keranjang</span><b>{cartCount}</b></div>
      </nav>
    </header>
  )
}