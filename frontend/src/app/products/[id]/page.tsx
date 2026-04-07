'use client';
import { useState, use } from 'react';
import Link from 'next/link';

const allProducts = [
  { id: '1', name: 'Premium Cotton Tee', price: '$35.00', category: 'Men', description: 'Crafted from 100% organic cotton for unparalleled comfort and a tailored fit.' },
  { id: '2', name: 'Linen Summer Dress', price: '$85.00', category: 'Women', description: 'Lightweight linen blend perfect for warm days. Elegant and effortless.' },
  { id: '3', name: 'Classic Denim Jacket', price: '$120.00', category: 'Unisex', description: 'A timeless wardrobe staple. Premium denim with modern tailoring.' },
  { id: '4', name: 'Kids Casual Fit', price: '$45.00', category: 'Kids', description: 'Comfortable and durable clothing designed for active kids.' },
  { id: '5', name: 'Minimalist Hoodie', price: '$65.00', category: 'Men', description: 'Clean lines, premium fleece. The essential hoodie for modern minimalists.' },
  { id: '6', name: 'Tailored Trousers', price: '$90.00', category: 'Women', description: 'Perfectly tailored with a flattering silhouette. Office to evening ready.' },
  { id: '7', name: 'Slim Fit Chinos', price: '$78.00', category: 'Men', description: 'Versatile chinos with a modern slim fit. Premium stretch cotton.' },
  { id: '8', name: 'Linen Casual Shirt', price: '$55.00', category: 'Men', description: 'Breathable linen shirt for relaxed elegance. Perfect layering piece.' },
  { id: '9', name: 'Silk Blend Top', price: '$68.00', category: 'Women', description: 'Luxurious silk blend with a delicate drape. Understated sophistication.' },
  { id: '10', name: 'Knit Cardigan', price: '$95.00', category: 'Women', description: 'Soft merino wool knit. A cozy essential for transitional weather.' },
  { id: '11', name: 'Junior Denim Set', price: '$52.00', category: 'Kids', description: 'Matching denim coordinates for stylish little ones.' },
  { id: '12', name: 'Playful Print Tee', price: '$28.00', category: 'Kids', description: 'Fun graphic prints on ultra-soft organic cotton.' },
];

const categories = ['men', 'women', 'kids'];

export default function ProductOrCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  // Check if this is a category
  if (categories.includes(id.toLowerCase())) {
    const categoryName = id.charAt(0).toUpperCase() + id.slice(1);
    const filtered = allProducts.filter(p => p.category.toLowerCase() === id.toLowerCase());
    return <CategoryView title={categoryName} products={filtered} />;
  }

  // Otherwise it's a product detail
  const product = allProducts.find(p => p.id === id) || allProducts[0];
  return <ProductDetailView product={product} />;
}

function CategoryView({ title, products }: { title: string; products: typeof allProducts }) {
  return (
    <div className="container section animate-fade-in">
      <h1 className="section-title">{title}&apos;s Collection</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link href={`/products/${product.id}`}>
              <div className="product-image" style={{ backgroundColor: '#eee' }}></div>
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

function ProductDetailView({ product }: { product: typeof allProducts[0] }) {
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState('M');
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="container section animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
      <div style={{ backgroundColor: '#eee', width: '100%', height: '600px', borderRadius: '8px' }}></div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--accent-color)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '1px' }}>{product.category}</span>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{product.name}</h1>
        <p style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '20px' }}>{product.price}</p>
        <p style={{ color: 'var(--text-light)', marginBottom: '30px', lineHeight: '1.8' }}>{product.description}</p>

        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ marginBottom: '10px', fontWeight: 600 }}>Size</h4>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['S', 'M', 'L', 'XL'].map((s) => (
              <button key={s} onClick={() => setSize(s)} style={{ width: '44px', height: '44px', border: `2px solid ${size === s ? 'var(--primary-color)' : 'var(--border-color)'}`, backgroundColor: size === s ? 'var(--primary-color)' : 'transparent', color: size === s ? 'white' : 'var(--text-main)', borderRadius: '6px', fontWeight: 500, transition: 'all 0.2s ease' }}>{s}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
          <h4 style={{ fontWeight: 600 }}>Quantity</h4>
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
            <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '10px 15px', fontSize: '1.1rem' }}>−</button>
            <span style={{ padding: '10px 18px', borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)', fontWeight: 500 }}>{qty}</span>
            <button onClick={() => setQty(qty + 1)} style={{ padding: '10px 15px', fontSize: '1.1rem' }}>+</button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-primary" onClick={handleAddToCart} style={{ flex: 1, padding: '15px', fontSize: '1rem' }}>
            {addedToCart ? '✓ Added!' : 'Add to Cart'}
          </button>
          <button onClick={() => setWishlisted(!wishlisted)} style={{ padding: '15px 20px', border: '1px solid var(--border-color)', borderRadius: '6px', fontSize: '1.2rem', transition: 'all 0.2s ease', backgroundColor: wishlisted ? '#fff0f0' : 'transparent' }}>
            {wishlisted ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Reviews Section */}
        <div style={{ marginTop: '40px', borderTop: '1px solid var(--border-color)', paddingTop: '30px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '1.3rem' }}>Customer Reviews</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ padding: '15px', backgroundColor: 'var(--bg-main)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: 600 }}>Sarah J.</span>
                <span style={{ color: '#f5a623' }}>★★★★★</span>
              </div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Absolutely love the quality. Fits perfectly and the material is premium.</p>
            </div>
            <div style={{ padding: '15px', backgroundColor: 'var(--bg-main)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontWeight: 600 }}>Mike R.</span>
                <span style={{ color: '#f5a623' }}>★★★★☆</span>
              </div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Great piece for the price. Would buy again.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
