import Link from 'next/link';

export default function CartPage() {
  const cartItems = [
    { id: '1', name: 'Premium Cotton Tee', price: 35.00, qty: 2, size: 'M', image: '/images/tee.webp' },
    { id: '2', name: 'Linen Summer Dress', price: 85.00, qty: 1, size: 'S', image: '/images/dress.webp' }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="container section animate-fade-in">
      <h1 className="section-title">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 0' }}>
          <p style={{ marginBottom: '20px', fontSize: '1.2rem', color: 'var(--text-light)' }}>Your cart is empty.</p>
          <Link href="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(300px, 1fr)', gap: '40px' }}>
          {/* Cart Items */}
          <div>
            {cartItems.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '30px', marginBottom: '30px' }}>
                <div style={{ width: '120px', height: '150px', backgroundColor: '#eee', borderRadius: '4px', backgroundImage: `url(${item.image})`, backgroundSize: 'cover' }}></div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.name}</h3>
                      <p style={{ color: 'var(--text-light)' }}>Size: {item.size}</p>
                    </div>
                    <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>${item.price.toFixed(2)}</p>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '4px', width: 'max-content' }}>
                      <button style={{ padding: '8px 12px' }}>-</button>
                      <span style={{ padding: '8px 12px', borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }}>{item.qty}</span>
                      <button style={{ padding: '8px 12px' }}>+</button>
                    </div>
                    <button style={{ color: 'red', textDecoration: 'underline' }}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{ backgroundColor: 'var(--secondary-color)', padding: '30px', borderRadius: '8px', border: '1px solid var(--border-color)', height: 'max-content' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ color: 'var(--text-light)' }}>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ color: 'var(--text-light)' }}>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ fontWeight: 600, fontSize: '1.2rem' }}>Total</span>
              <span style={{ fontWeight: 600, fontSize: '1.2rem' }}>${subtotal.toFixed(2)}</span>
            </div>
            
            <Link href="/checkout" style={{ display: 'block', textAlign: 'center' }} className="btn-primary">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}
