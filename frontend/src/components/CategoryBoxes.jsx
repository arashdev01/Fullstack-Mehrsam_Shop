import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import API_URL from '../api';

const getCategoryIcon = name => {
  if (name.includes('شلوار') || name.includes('جین')) return '👖';
  if (name.includes('تیشرت')) return '👕';
  if (name.includes('زمستانی') || name.includes('پاییزی')) return '🧥';
  if (name.includes('دخترانه')) return '👗';
  if (name.includes('مردانه')) return '👔';
  return '🏷️';
};

export default function CategoryBoxes() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/categories/`);
        const data = response.data.results || response.data;

        if (!cancelled) {
          setCategories(
            Array.isArray(data) ? data.filter(category => category.slug) : []
          );
        }
      } catch (error) {
        console.error('خطا در دریافت دسته‌بندی‌ها:', error);
        if (!cancelled) setCategories([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="category-boxes" className="my-4">
      <style>{`
        #category-boxes .cat-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fff;
          border: 1px solid #eee;
          border-radius: 10px;
          padding: 18px 20px;
          text-decoration: none;
          color: #333;
          font-size: 15px;
          font-weight: 600;
          transition: box-shadow 0.2s, transform 0.2s;
          height: 100%;
        }
        #category-boxes .cat-item:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.1);
          transform: translateY(-2px);
          color: #333;
        }
        #category-boxes .cat-icon {
          font-size: 28px;
          margin-right: 0;
          margin-left: 10px;
        }
      `}</style>

      <div className="container-fluid px-3 px-lg-4">
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-6 g-3">
          {loading ? (
            <div className="col-12 text-center py-3">
              در حال بارگذاری دسته‌بندی‌ها...
            </div>
          ) : categories.length > 0 ? (
            categories.map(cat => (
              <div key={cat.id} className="col">
                <Link to={`/category/${cat.slug}`} className="cat-item">
                  <span>{cat.name}</span>
                  <span className="cat-icon">
                    {getCategoryIcon(cat.name || '')}
                  </span>
                </Link>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-3">
              دسته‌بندی‌ای برای نمایش وجود ندارد.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
