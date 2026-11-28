import { Heart, ShoppingBag, Check } from 'lucide-react'

const rupiah = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)

export default function ProductCard({ product, isFavorite, inCart, onFavorite, onAddCart, onDelete }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" onError={e => { e.currentTarget.style.opacity = '.15' }} />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`} onClick={() => onFavorite(product.id)} aria-label={isFavorite ? 'Hapus dari favorit' : 'Tambahkan ke favorit'}>
          <Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>{rupiah(product.price)}</strong>
          <button className={`add-btn ${inCart ? 'added' : ''}`} onClick={() => onAddCart(product.id)} aria-label="Tambahkan ke keranjang">
            {inCart ? <Check size={17} /> : <ShoppingBag size={17} />}
          </button>
        </div>
        {onDelete && <button className="delete-product" onClick={() => onDelete(product.id)}>Hapus produk</button>}
      </div>
    </article>
  )
}