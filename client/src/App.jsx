import { useMemo, useState } from 'react';
import { Search, Heart, UserRound, ShoppingBag, Utensils, Car, Package, ArrowUpDown, MapPin, Menu } from 'lucide-react';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ทั้งหมด');
  const [sort, setSort] = useState('asc');
  const [items, setItems] = useState([]);
  const [saved, setSaved] = useState([]);
  const [busy, setBusy] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const results = useMemo(() => items
    .filter(x => category === 'ทั้งหมด' || (category === 'สินค้า' ? x.category === 'สินค้า' : x.category === 'บริการ'))
    .sort((a, b) => sort === 'asc' ? a.price - b.price : b.price - a.price), [items, category, sort]);

  async function search() {
    const q = query.trim();
    if (!q || busy) return;
    setBusy(true);
    setError('');
    setSearched(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'ค้นหาไม่สำเร็จ กรุณาลองใหม่');
      setItems(Array.isArray(data.results) ? data.results : []);
      if (!data.results?.length) setError(data.note || 'ยังไม่มีแหล่งข้อมูลสินค้าที่เชื่อมต่อ');
    } catch (err) {
      setItems([]);
      setError(err.message || 'เชื่อมต่อ CHECK API ไม่ได้ กรุณาตรวจสอบว่า Server ทำงานอยู่');
    } finally { setBusy(false); }
  }

  return <div className="app">
    <header className="topbar"><div className="brand">CHECK<span>.</span><small>Compare Before You Buy.</small></div><button className="icon-btn" aria-label="เมนู"><Menu/></button></header>
    <main>
      <section className="hero">
        <div className="eyebrow">SMART PRICE COMPARISON</div>
        <h1>ก่อนซื้อ เช็กให้ชัวร์</h1>
        <p>ค้นหาและเปรียบเทียบสินค้าจากแหล่งข้อมูลที่เชื่อมต่อ</p>
        <form className="searchbox" onSubmit={e => { e.preventDefault(); search(); }}><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ค้นหาสินค้า..." aria-label="ค้นหาสินค้า"/><button type="submit" disabled={busy}>{busy?'กำลังค้นหา':'ค้นหา'}</button></form>
        <div className="hint">ตอนนี้ระบบยังไม่เชื่อมต่อ Marketplace API</div>
      </section>
      <section className="section">
        <div className="section-head"><div><h2>เลือกหมวดหมู่</h2><p>กรองผลการค้นหา</p></div></div>
        <div className="categories">
          {[['ทั้งหมด',ShoppingBag],['ช้อปปิ้ง',ShoppingBag],['อาหาร',Utensils],['เดินทาง',Car],['ขนส่ง',Package]].map(([name,Icon])=><button key={name} className={'category '+(category===(name==='ช้อปปิ้ง'?'สินค้า':name==='ทั้งหมด'?'ทั้งหมด':'บริการ')?'active':'')} onClick={()=>setCategory(name==='ทั้งหมด'?'ทั้งหมด':name==='ช้อปปิ้ง'?'สินค้า':'บริการ')}><Icon/><span>{name}</span></button>)}
        </div>
      </section>
      <section className="section">
        <div className="section-head"><div><h2>{searched ? 'ผลการค้นหา' : 'เริ่มค้นหาสินค้า'}</h2><p>{searched ? `คำค้น “${query}”` : 'ผลลัพธ์จะแสดงเมื่อเชื่อมต่อแหล่งข้อมูลจริง'}</p></div><button className="sort" onClick={()=>setSort(sort==='asc'?'desc':'asc')}><ArrowUpDown size={16}/> {sort==='asc'?'ราคาต่ำสุด':'ราคาสูงสุด'}</button></div>
        {error && <div className="empty" role="status">{error}</div>}
        <div className="product-grid">{results.map(item=><article className="product" key={item.id}><button className="heart" aria-label="บันทึกรายการโปรด" onClick={()=>setSaved(s=>s.includes(item.id)?s.filter(x=>x!==item.id):[...s,item.id])}><Heart size={18} fill={saved.includes(item.id)?'#7b45d6':'none'}/></button><div className="product-art">{item.image || '🛍️'}</div><div className="product-info"><span className="tag">{item.category || 'สินค้า'}</span><h3>{item.name}</h3><p>{item.brand || item.source || 'แหล่งข้อมูล'}{item.shops ? ` · พบ ${item.shops} แหล่ง` : ''}</p><strong>฿{Number(item.price).toLocaleString('th-TH')}</strong></div></article>)}</div>
      </section>
      <section className="service-note"><MapPin/><div><b>ข้อมูลจากแหล่งที่เชื่อมต่อ</b><p>ระบบจะแสดงราคาเมื่อมี marketplace API ที่ได้รับอนุญาตและตั้งค่าเรียบร้อยแล้ว</p></div></section>
    </main>
    <nav className="bottom-nav"><a className="active"><ShoppingBag/>หน้าแรก</a><a><Search/>ค้นหา</a><a><Heart/>รายการโปรด ({saved.length})</a><a><UserRound/>โปรไฟล์</a></nav>
    <footer>© CHECK · Compare Before You Buy.</footer>
  </div>;
}
