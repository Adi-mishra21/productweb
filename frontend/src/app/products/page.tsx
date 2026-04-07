import Link from 'next/link';

export default function ProductsPage() {
  const products = [
    { id: '1', name: 'Premium Cotton Tee', price: '$35.00', image: '/images/tee.webp', category: 'Men' },
    { id: '2', name: 'Linen Summer Dress', price: '$85.00', image: '/images/dress.webp', category: 'Women' },
    { id: '3', name: 'Classic Denim Jacket', price: '$120.00', image: '/images/jacket.webp', category: 'Unisex' },
    { id: '4', name: 'Kids Casual Fit', price: '$45.00', image: '/images/kids.webp', category: 'Kids' },
    { id: '5', name: 'Minimalist Hoodie', price: '$65.00', image: '/images/jacket.webp', category: 'Men' },
    { id: '6', name: 'Tailored Trousers', price: '$90.00', image: '/images/tee.webp', category: 'Women' },
  ];

  return (
    <div className="container section animate-fade-in">
      <h1 className="section-title">All Products</h1>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <select style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
            <option>All Categories</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
          <select style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
            <option>All Sizes</option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
          </select>
        </div>
        <div>
          <select style={{ padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link href={`/products/${product.id}`}>
              <div className="product-image" style={{ backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="product-info">
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase', fontWeight: 600 }}>{product.category}</span>
                <h3 className="product-title">{product.name}</h3>
                <div className="product-price">{product.price}</div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
