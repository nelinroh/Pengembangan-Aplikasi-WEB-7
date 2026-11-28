import { useState } from 'react'
import { Plus, X } from 'lucide-react'

export default function AddProductForm({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Accessories')
  const [description, setDescription] = useState('Produk pilihan yang cocok untuk keseharian.')
  const submit = e => {
    e.preventDefault()
    if (!name.trim() || Number(price) <= 0) return
    onAdd({ name: name.trim(), price: Number(price), category, description, badge: 'New', image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85' })
    setName(''); setPrice(''); setOpen(false)
  }
  return (
    <>
      <button className="add-product-trigger" onClick={() => setOpen(true)}><Plus size={17} /> Tambah produk</button>
      {open && <div className="modal-backdrop" onClick={() => setOpen(false)}>
        <form className="product-form" onClick={e => e.stopPropagation()} onSubmit={submit}>
          <button type="button" className="modal-close" onClick={() => setOpen(false)} aria-label="Tutup"><X size={19} /></button>
          <span className="eyebrow">ADD TO COLLECTION</span>
          <h2>Produk baru</h2>
          <label>Nama produk<input required value={name} onChange={e => setName(e.target.value)} placeholder="Contoh: Mini Flower Vase" /></label>
          <label>Harga (Rp)<input required type="number" min="1" value={price} onChange={e => setPrice(e.target.value)} placeholder="85000" /></label>
          <label>Kategori<select value={category} onChange={e => setCategory(e.target.value)}><option>Accessories</option><option>Home & Living</option><option>Stationery</option></select></label>
          <label>Deskripsi<textarea value={description} onChange={e => setDescription(e.target.value)} rows="2" /></label>
          <button className="submit-product" type="submit">Simpan produk <Plus size={16} /></button>
        </form>
      </div>}
    </>
  )
}