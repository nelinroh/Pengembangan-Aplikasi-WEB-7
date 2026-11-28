import { useMemo, useState } from 'react'
import { initialProducts } from './data/products'
import Header from './components/Header'
import Hero from './components/Hero'
import Toolbar from './components/Toolbar'
import ProductCard from './components/ProductCard'
import AddProductForm from './components/AddProductForm'
import EmptyState from './components/EmptyState'
import Footer from './components/Footer'

export default function App() {
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Semua')
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)

  const categories = useMemo(() => ['Semua', ...new Set(products.map(p => p.category))], [products])
  const visibleProducts = useMemo(() => products.filter(product => {
    const matchesSearch = `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'Semua' || product.category === category
    const matchesFavorite = !showFavorites || favorites.includes(product.id)
    return matchesSearch && matchesCategory && matchesFavorite
  }), [products, search, category, showFavorites, favorites])

  const toggleFavorite = id => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  const toggleCart = id => setCart(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  const addProduct = product => setProducts(current => [{ ...product, id: Date.now() }, ...current])
  const deleteProduct = id => {
    setProducts(current => current.filter(product => product.id !== id))
    setFavorites(current => current.filter(item => item !== id))
    setCart(current => current.filter(item => item !== id))
  }
  const resetFilters = () => { setSearch(''); setCategory('Semua'); setShowFavorites(false) }

  return (
    <div className="app-shell">
      <Header cartCount={cart.length} favoriteCount={favorites.length} showFavorites={showFavorites} onShowFavorites={() => setShowFavorites(value => !value)} />
      <main>
        <Hero totalProducts={products.length} />
        <section className="catalog-section" id="catalog">
          <div className="section-heading">
            <div><span className="eyebrow">THE LITTLE THINGS SHOP</span><h2>{showFavorites ? 'Produk favorit' : 'Katalog pilihan'}<span className="heading-dot">.</span></h2></div>
            <AddProductForm onAdd={addProduct} />
          </div>
          <Toolbar search={search} onSearch={setSearch} category={category} onCategory={setCategory} categories={categories} count={visibleProducts.length} showFavorites={showFavorites} onClearFavorites={resetFilters} />
          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map(product => <ProductCard key={product.id} product={product} isFavorite={favorites.includes(product.id)} inCart={cart.includes(product.id)} onFavorite={toggleFavorite} onAddCart={toggleCart} onDelete={deleteProduct} />)}
            </div>
          ) : <EmptyState favoritesOnly={showFavorites} onReset={resetFilters} />}
        </section>
        <section className="bottom-note"><span>✳</span><p>Barang yang baik bukan cuma tentang benda,<br />tapi juga tentang cerita yang kamu buat dengannya.</p><span>✳</span></section>
      </main>
      <Footer />
    </div>
  )
}