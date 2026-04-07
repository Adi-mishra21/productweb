import Link from 'next/link';

export default function Home() {
  const trendingProducts = [
    { id: '1', name: 'Premium Cotton Tee', price: '$35.00', image: '/images/tee.webp', category: 'Men' },
    { id: '2', name: 'Linen Summer Dress', price: '$85.00', image: '/images/dress.webp', category: 'Women' },
    { id: '3', name: 'Classic Denim Jacket', price: '$120.00', image: '/images/jacket.webp', category: 'Unisex' },
    { id: '4', name: 'Kids Casual Fit', price: '$45.00', image: '/images/kids.webp', category: 'Kids' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>ELEVATE YOUR STYLE</h1>
          <p>Discover minimal, premium clothing crafted for everyday elegance.</p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link href="/products/women" className="btn-primary">Shop Women</Link>
            <Link href="/products/men" className="btn-secondary">Shop Men</Link>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="section container">
        <h2 className="section-title">Trending Now</h2>
        <div className="product-grid">
          {trendingProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/products/${product.id}`}>
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-info">
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase', fontWeight: 600 }}>{product.category}</span>
                  <h3 className="product-title">{product.name}</h3>
                  <div className="product-price">{product.price}</div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Story / Testimonials */}
      <section style={{ backgroundColor: 'var(--secondary-color)', padding: '80px 0', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 className="section-title">Our Story</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '40px' }}>
            Khiladi was born out of a desire to create clothing that feels as good as it looks. 
            We believe in premium materials, ethical manufacturing, and timeless designs that 
            outlast seasonal trends. Experience the pinnacle of modern minimalism.
          </p>
          
          <div style={{ padding: '40px', backgroundColor: 'var(--bg-main)', borderRadius: '8px' }}>
            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', marginBottom: '20px' }}>
              "The quality is unmatched. I've completely overhauled my wardrobe with Khiladi's essential pieces. The fit and finish are truly premium."
            </p>
            <h4 style={{ fontWeight: 600 }}>- Sarah Jenkins, Verified Buyer</h4>
          </div>
        </div>
      </section>
    </div>
  );
}
