import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function QuickShopPage() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products/")
      .then(res => {
        if (!res.ok) throw new Error("API Error");
        return res.json();
      })
      .then(data => setProducts(Array.isArray(data) ? data : data.results || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      p.name?.toLowerCase().includes(search.trim().toLowerCase())
    );

    if (sort === "cheap") list.sort((a,b) => Number(a.price)-Number(b.price));
    if (sort === "expensive") list.sort((a,b) => Number(b.price)-Number(a.price));
    if (sort === "newest") list.sort((a,b) => b.id-a.id);

    return list;
  }, [products, search, sort]);

  const money = value =>
    Number(value || 0).toLocaleString("fa-IR") + " تومان";

  return (
    <main className="ms-shop" dir="rtl">
      <style>{`
        .ms-shop {
          background:#f7f6fa;
          min-height:80vh;
          padding:35px 0 65px;
          color:#30283e;
          font-family:inherit;
        }
        .ms-shop .shop-wrap {
          max-width:1400px;
          margin:auto;
          padding:0 22px;
        }
        .ms-shop .shop-intro {
          background:linear-gradient(125deg,#332448,#59406d);
          color:white;
          padding:32px;
          border-radius:22px;
          margin-bottom:28px;
          position:relative;
          overflow:hidden;
        }
        .ms-shop .shop-intro h1 {
          font-size:25px;
          font-weight:900;
          margin:0 0 9px;
        }
        .ms-shop .shop-intro p {
          color:#e5ddeb;
          margin:0;
          font-size:13px;
        }
        .ms-shop .shop-search {
          display:flex;
          align-items:center;
          background:white;
          border:2px solid #e9dfef;
          border-radius:14px;
          padding:5px 15px;
          margin-top:25px;
          box-shadow:0 8px 25px #170d2820;
        }
        .ms-shop .shop-search span {
          color:#9075a8;
          font-size:21px;
        }
        .ms-shop .shop-search input {
          border:0;
          outline:0;
          width:100%;
          padding:12px;
          font-size:14px;
          background:transparent;
          color:#30283e;
        }
        .ms-shop .shop-toolbar {
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin:28px 0 17px;
          gap:12px;
        }
        .ms-shop .shop-toolbar h2 {
          font-size:19px;
          font-weight:900;
          margin:0;
        }
        .ms-shop .shop-toolbar select {
          border:1px solid #e6dfeb;
          background:white;
          border-radius:9px;
          padding:10px;
          color:#51445f;
          font-family:inherit;
          max-width:165px;
        }
        .ms-shop .shop-count {
          color:#91879a;
          font-size:12px;
          margin-top:7px;
        }
        .ms-shop .shop-grid {
          display:grid;
          grid-template-columns:repeat(4,minmax(0,1fr));
          gap:18px;
        }
        .ms-shop .shop-card {
          background:white;
          border:1px solid #eeeaf1;
          border-radius:16px;
          padding:12px;
          text-decoration:none;
          color:inherit;
          min-width:0;
          transition:.22s ease;
          display:block;
        }
        .ms-shop .shop-card:hover {
          transform:translateY(-5px);
          border-color:#d7c4e6;
          box-shadow:0 12px 30px #33244815;
        }
        .ms-shop .shop-image {
          width:100%;
          aspect-ratio:1/1.12;
          background:#f7f5f8;
          border-radius:11px;
          overflow:hidden;
          display:flex;
          align-items:center;
          justify-content:center;
        }
        .ms-shop .shop-image img {
          width:100%;
          height:100%;
          object-fit:contain;
          mix-blend-mode:multiply;
        }
        .ms-shop .shop-name {
          font-size:13px;
          font-weight:700;
          line-height:1.9;
          height:49px;
          overflow:hidden;
          margin:13px 0 9px;
        }
        .ms-shop .shop-price {
          font-size:15px;
          font-weight:900;
          color:#59406d;
          margin-bottom:10px;
        }
        .ms-shop .shop-stock {
          font-size:11px;
          color:#239568;
        }
        .ms-shop .shop-empty {
          background:white;
          padding:55px 15px;
          text-align:center;
          border-radius:15px;
          color:#81768d;
        }
        @media(max-width:900px) {
          .ms-shop .shop-grid {
            grid-template-columns:repeat(3,minmax(0,1fr));
            gap:12px;
          }
        }
        @media(max-width:550px) {
          .ms-shop {padding-top:18px}
          .ms-shop .shop-wrap {padding:0 12px}
          .ms-shop .shop-intro {
            padding:23px 17px;
            border-radius:16px;
          }
          .ms-shop .shop-intro h1 {font-size:21px}
          .ms-shop .shop-grid {
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:9px;
          }
          .ms-shop .shop-card {padding:8px;border-radius:12px}
          .ms-shop .shop-name {font-size:12px}
          .ms-shop .shop-price {font-size:12px}
          .ms-shop .shop-toolbar h2 {font-size:16px}
        }
      `}</style>

      <div className="shop-wrap">

        <section className="shop-intro">
          <h1>فروشگاه مهرسام</h1>
          <p>دنیای استایل و انتخاب‌های خاص؛ همه محصولات در یک جا</p>

          <div className="shop-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="نام محصول موردنظرت را جستجو کن..."
            />
          </div>
        </section>

        <section>
          <div className="shop-toolbar">
            <div>
              <h2>همه محصولات</h2>
              <div className="shop-count">
                {filtered.length.toLocaleString("fa-IR")} محصول
              </div>
            </div>

            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="newest">جدیدترین</option>
              <option value="cheap">ارزان‌ترین</option>
              <option value="expensive">گران‌ترین</option>
            </select>
          </div>

          {loading ? (
            <div className="shop-empty">در حال دریافت محصولات...</div>
          ) : filtered.length === 0 ? (
            <div className="shop-empty">محصولی پیدا نشد.</div>
          ) : (
            <div className="shop-grid">
              {filtered.map(p => (
                <Link
                  to={`/product/${p.id}`}
                  className="shop-card"
                  key={p.id}
                >
                  <div className="shop-image">
                    {p.image && (
                      <img src={p.image} alt={p.name} loading="lazy" />
                    )}
                  </div>

                  <div className="shop-name">{p.name}</div>
                  <div className="shop-price">{money(p.price)}</div>
                  <div className="shop-stock">
                    {p.stock > 0 ? "● موجود در انبار" : "● ناموجود"}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
