export default function CheckoutPage() {
  return (
    <div className="container section animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(300px, 1fr)', gap: '40px' }}>
      
      {/* Checkout Form */}
      <div>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '30px' }}>Checkout</h2>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Shipping Address */}
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Shipping Address</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Full Name</label>
                <input type="text" style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px' }} placeholder="John Doe" />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Address</label>
                <input type="text" style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px' }} placeholder="123 Main St" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>City</label>
                <input type="text" style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px' }} placeholder="New York" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Postal Code</label>
                <input type="text" style={{ width: '100%', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '4px' }} placeholder="10001" />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Payment Method</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '15px', border: '1px solid var(--border-color)', borderRadius: '4px', cursor: 'pointer' }}>
                <input type="radio" name="payment" defaultChecked />
                <span style={{ fontWeight: 500 }}>Credit Card (Stripe)</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '15px', border: '1px solid var(--border-color)', borderRadius: '4px', cursor: 'pointer' }}>
                <input type="radio" name="payment" />
                <span style={{ fontWeight: 500 }}>PayPal</span>
              </label>
            </div>
          </div>
        </form>
      </div>

      {/* Order Summary */}
      <div style={{ backgroundColor: 'var(--secondary-color)', padding: '30px', borderRadius: '8px', border: '1px solid var(--border-color)', height: 'max-content' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>Order Summary</h3>
        
        {/* Mock Items */}
        <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
               <div style={{ width: '40px', height: '50px', backgroundColor: '#eee', borderRadius: '4px' }}></div>
               <div>
                 <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>Premium Cotton Tee x 2</p>
                 <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Size: M</p>
               </div>
            </div>
            <span>$70.00</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', borderTop: '1px solid var(--border-color)', paddingTop: '15px' }}>
          <span style={{ color: 'var(--text-light)' }}>Subtotal</span>
          <span>$70.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
          <span style={{ color: 'var(--text-light)' }}>Shipping</span>
          <span>$10.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
          <span style={{ color: 'var(--text-light)' }}>Tax</span>
          <span>$5.60</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', paddingTop: '20px', borderTop: '1px solid var(--primary-color)' }}>
          <span style={{ fontWeight: 600, fontSize: '1.2rem' }}>Total</span>
          <span style={{ fontWeight: 600, fontSize: '1.2rem' }}>$85.60</span>
        </div>
        
        <button style={{ width: '100%', padding: '15px' }} className="btn-primary">Place Order</button>
      </div>

    </div>
  );
}
