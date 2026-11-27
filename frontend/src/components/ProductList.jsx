import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams, useLocation } from 'react-router-dom';
import ProductSidebar from './ProductSidebar';
import API_URL from '../api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    categories: [],
    priceMin: '',
    priceMax: '',
    onlyAvailable: false,
  });
  const [filterOpen, setFilterOpen] = useState(false);

  const { categoryId } = useParams();
  const location = useLocation();

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);

      try {
        const params = {};
        const queryParams = new URLSearchParams(location.search);
        const search = queryParams.get('search');

        if (categoryId) params.category = categoryId;
        if (search) params.search = search;

        const response = await axios.get(
          `${API_URL}/api/products/`,
          { params }
        );

        const data = response.data.results || response.data;

        if (!cancelled) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error('خطا در دریافت محصولات:', error);

        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [categoryId, location.search]);

  const formatPrice = price => {
    return new Intl.NumberFormat('fa-IR').format(price);
  };

  const sortProducts = type => {
    const sorted = [...products].sort((a, b) => {
      if (type === 'cheap') return Number(a.price) - Number(b.price);
      return Number(b.price) - Number(a.price);
    });

    setProducts(sorted);
  };

  const filteredProducts = products.filter(product => {
    const selectedCategories = filters.categories || [];

    if (
      selectedCategories.length > 0 &&
      !selectedCategories.some(
        categoryId => Number(categoryId) === Number(product.category?.id)
      )
    ) {
      return false;
    }

    if (
      filters.priceMin !== '' &&
      Number(product.price) < Number(filters.priceMin)
    ) {
      return false;
    }

    if (
      filters.priceMax !== '' &&
      Number(product.price) > Number(filters.priceMax)
    ) {
      return false;
    }

    if (filters.onlyAvailable && Number(product.stock) <= 0) {
      return false;
    }

    return true;
  });

  if (loading) {
    return <div className="text-center mt-5">در حال بارگذاری...</div>;
  }

  return (
    <div className="container mt-3 mt-md-4 ms-product-list">
      <style>{`
        .ms-product-list {
          padding-bottom: 36px;
        }
        .ms-product-list .ms-product-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .ms-product-list .ms-product-sort {
          display: flex;
          gap: 8px;
        }
        .ms-product-list .ms-product-image-wrap {
          width: 100%;
          aspect-ratio: 4 / 5;
          background: #f8f7f5;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ms-product-list .ms-product-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 8px;
        }
        .ms-product-list .ms-product-title {
          font-size: 14px;
          line-height: 1.8;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 3.6em;
        }
        .ms-product-list .ms-product-card {
          transition: box-shadow .2s ease, transform .2s ease;
        }
        .ms-product-list .ms-product-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 22px rgba(0,0,0,.08);
        }
        .ms-mobile-filter-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1050;
          background: rgba(0,0,0,.42);
        }
        .ms-mobile-filter-panel {
          position: absolute;
          top: 0;
          right: 0;
          width: min(88vw, 380px);
          max-width: 380px;
          height: 100%;
          overflow-y: auto;
          background: #fff;
          box-shadow: -8px 0 30px rgba(0,0,0,.12);
        }
        .ms-mobile-filter-header {
          position: sticky;
          top: 0;
          z-index: 3;
          background: #fff;
        }
        @media (max-width: 575.98px) {
          .ms-product-list.container {
            padding-left: 12px;
            padding-right: 12px;
          }
          .ms-product-list .ms-product-toolbar {
            align-items: flex-start;
          }
          .ms-product-list .ms-product-sort {
            width: 100%;
          }
          .ms-product-list .ms-product-sort .btn {
            flex: 1;
            min-width: 0;
            padding: 8px 5px;
            font-size: 11px;
            white-space: nowrap;
          }
          .ms-product-list .card-body {
            padding: 10px;
          }
          .ms-product-list .ms-product-title {
            font-size: 12px;
            line-height: 1.7;
          }
          .ms-product-list .ms-product-price {
            font-size: 12px;
          }
          .ms-product-list .ms-product-stock {
            font-size: 10px;
          }
          .ms-product-list .ms-buy-btn {
            min-height: 40px;
            padding: 8px 4px;
            font-size: 11px;
          }
          .ms-product-list .ms-product-card {
            border-radius: 13px !important;
          }
        }
      `}</style>

      <div className="row g-4">

        {/* سایدبار دسکتاپ */}
        <div className="col-12 col-lg-3 d-none d-lg-block">
          <ProductSidebar onFilterChange={setFilters} />
        </div>

        {/* دکمه فیلتر موبایل */}
        <div className="col-12 d-lg-none">
          <button
            type="button"
            className="btn btn-outline-primary rounded-pill w-100 ms-mobile-filter-button"
            onClick={() => setFilterOpen(true)}
          >
            ☰ فیلترها
          </button>
        </div>

        {/* پنل فیلتر موبایل */}
        {filterOpen && (
          <div
            className="d-lg-none ms-mobile-filter-backdrop"
            onClick={() => setFilterOpen(false)}
          >
            <div
              className="bg-white h-100 ms-mobile-filter-panel"
              onClick={e => e.stopPropagation()}
            >
              <div className="d-flex justify-content-between align-items-center p-3 border-bottom ms-mobile-filter-header">
                <h5 className="mb-0 fw-bold">فیلترها</h5>

                <button
                  type="button"
                  className="btn-close"
                  aria-label="بستن"
                  onClick={() => setFilterOpen(false)}
                />
              </div>

              <div className="p-3">
                <ProductSidebar onFilterChange={setFilters} />
              </div>
            </div>
          </div>
        )}

        {/* لیست محصولات */}
        <div className="col-12 col-lg-9">
          <div className="ms-product-toolbar mb-4">
            <h4 className="fw-bold mb-0">
              {categoryId ? 'محصولات این دسته' : 'همه محصولات'}
            </h4>

            <div className="ms-product-sort">
              <button
                className="btn btn-sm btn-outline-primary rounded-pill px-3"
                onClick={() => sortProducts('expensive')}
              >
                گران‌ترین
              </button>

              <button
                className="btn btn-sm btn-outline-primary rounded-pill px-3"
                onClick={() => sortProducts('cheap')}
              >
                ارزان‌ترین
              </button>
            </div>
          </div>

          <div className="row g-2 g-md-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="col-6 col-sm-6 col-md-4 mb-3 text-end"
                >
                  <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden ms-product-card">
                    <div className="ms-product-image-wrap">
                      <img
                        src={product.image || '/images/no-image.png'}
                        onError={e => {
                          e.currentTarget.src = '/images/no-image.png';
                        }}
                        className="ms-product-image"
                        alt={product.name}
                        loading="lazy"
                      />
                    </div>

                    <div className="card-body d-flex flex-column">
                      <h6 className="card-title fw-bold mb-2 ms-product-title">
                        {product.name}
                      </h6>

                      <div className="mt-auto">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <span className="text-primary fw-bold small ms-product-price">
                            {formatPrice(product.price)} تومان
                          </span>

                          {Number(product.stock) > 0 ? (
                            <span className="badge bg-success-subtle text-success rounded-pill small ms-product-stock">
                              موجود: {product.stock}
                            </span>
                          ) : (
                            <span className="badge bg-danger-subtle text-danger rounded-pill small ms-product-stock">
                              ناموجود
                            </span>
                          )}
                        </div>

                        <Link
                          to={`/product/${product.id}`}
                          className={`btn rounded-pill w-100 ms-buy-btn ${
                            Number(product.stock) > 0
                              ? 'btn-primary'
                              : 'btn-secondary disabled'
                          }`}
                        >
                          {Number(product.stock) > 0
                            ? 'مشاهده و خرید'
                            : 'اتمام موجودی'}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <p className="lead">محصولی پیدا نشد.</p>

                <Link
                  to="/products"
                  className="btn btn-outline-secondary"
                >
                  بازگشت به همه محصولات
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}