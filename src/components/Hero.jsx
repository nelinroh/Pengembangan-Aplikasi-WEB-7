import { ArrowDownRight, Sparkles } from 'lucide-react'

export default function Hero({ totalProducts }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14} /> SMALL THINGS, GOOD DAYS</div>
        <h1>Temukan hal kecil<br />yang bikin <em>hari</em> indah.</h1>
        <p>Koleksi pilihan untuk menemani rutinitas, ruang, dan momen-momen favoritmu.</p>
        <a className="hero-cta" href="#catalog">Jelajahi katalog <ArrowDownRight size={17} /></a>
      </div>
      <div className="hero-art">
        <div className="art-orbit"></div>
        <div className="hero-note">a little<br />something<br /><strong>for you ♡</strong></div>
        <div className="hero-sticker">curated<br />with love</div>
        <div className="hero-stat"><strong>{totalProducts.toString().padStart(2, '0')}</strong><span>produk<br />pilihan</span></div>
      </div>
    </section>
  )
}