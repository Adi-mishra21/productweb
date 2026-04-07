'use client';
import { useState } from 'react';
import Link from 'next/link';

const mockProducts = [
  { id: '1', name: 'Premium Cotton Tee', price: 35, stock: 24, category: 'Men', status: 'Active' },
  { id: '2', name: 'Linen Summer Dress', price: 85, stock: 12, category: 'Women', status: 'Active' },
  { id: '3', name: 'Classic Denim Jacket', price: 120, stock: 8, category: 'Unisex', status: 'Active' },
  { id: '4', name: 'Kids Casual Fit', price: 45, stock: 30, category: 'Kids', status: 'Active' },
  { id: '5', name: 'Minimalist Hoodie', price: 65, stock: 0, category: 'Men', status: 'Out of Stock' },
];

const mockOrders = [
  { id: '#KH-1042', customer: 'Sarah Jenkins', date: 'Apr 7, 2026', total: '$155.00', status: 'Delivered', items: 3 },
  { id: '#KH-1041', customer: 'Mike Rodriguez', date: 'Apr 6, 2026', total: '$85.00', status: 'Shipped', items: 1 },
  { id: '#KH-1040', customer: 'Emily Chen', date: 'Apr 5, 2026', total: '$210.00', status: 'Processing', items: 4 },
  { id: '#KH-1039', customer: 'James Wilson', date: 'Apr 4, 2026', total: '$65.00', status: 'Delivered', items: 1 },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddProduct, setShowAddProduct] = useState(false);

  const stats = [
    { label: 'Total Revenue', value: '$12,450', color: '#2e7d32', bg: '#e8f5e9' },
    { label: 'Orders', value: '156', color: '#1565c0', bg: '#e3f2fd' },
    { label: 'Products', value: '48', color: '#6a1b9a', bg: '#f3e5f5' },
    { label: 'Customers', value: '89', color: '#ef6c00', bg: '#fff3e0' },
  ];

  const tabs = [
    { key: 'dashboard', label: '📊 Dashboard' },
    { key: 'products', label: '📦 Products' },
    { key: 'orders', label: '🛒 Orders' },
    { key: 'users', label: '👥 Users' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)' }}>
      {/* Sidebar */}
      <aside style={{ width: '240px', backgroundColor: 'var(--primary-color)', color: 'white', padding: '30px 0', flexShrink: 0 }}>
        <h2 style={{ padding: '0 20px', marginBottom: '30px', fontSize: '1.3rem' }}>Admin Panel</h2>
        <nav style={{ display: 'flex', flexDirection: 'column' }}>
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{ padding: '14px 20px', textAlign: 'left', color: activeTab === tab.key ? 'white' : '#aaa', backgroundColor: activeTab === tab.key ? 'rgba(255,255,255,0.1)' : 'transparent', borderLeft: activeTab === tab.key ? '3px solid var(--accent-color)' : '3px solid transparent', transition: 'all 0.2s', fontSize: '0.95rem' }}>
              {tab.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: '20px', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Link href="/" style={{ color: '#aaa', fontSize: '0.9rem' }}>← Back to Store</Link>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '30px', backgroundColor: 'var(--bg-main)', overflow: 'auto' }}>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade-in">
            <h1 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Dashboard Overview</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
              {stats.map(stat => (
                <div key={stat.label} style={{ backgroundColor: stat.bg, padding: '24px', borderRadius: '12px', border: 'none' }}>
                  <p style={{ color: stat.color, fontSize: '0.9rem', marginBottom: '8px', fontWeight: 500 }}>{stat.label}</p>
                  <p style={{ fontSize: '2rem', fontWeight: 700, color: stat.color }}>{stat.value}</p>
                </div>
              ))}
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.2rem' }}>Recent Orders</h3>
            <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#fafafa', borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Order</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Customer</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Date</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Total</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map(order => (
                    <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 600 }}>{order.id}</td>
                      <td style={{ padding: '14px 16px' }}>{order.customer}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--text-light)' }}>{order.date}</td>
                      <td style={{ padding: '14px 16px', fontWeight: 500 }}>{order.total}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500, backgroundColor: order.status === 'Delivered' ? '#e8f5e9' : order.status === 'Shipped' ? '#e3f2fd' : '#fff3e0', color: order.status === 'Delivered' ? '#2e7d32' : order.status === 'Shipped' ? '#1565c0' : '#ef6c00' }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h1 style={{ fontSize: '1.8rem' }}>Products</h1>
              <button className="btn-primary" onClick={() => setShowAddProduct(!showAddProduct)}>
                {showAddProduct ? 'Cancel' : '+ Add Product'}
              </button>
            </div>

            {showAddProduct && (
              <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '16px' }}>New Product</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <input placeholder="Product Name" style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                  <input placeholder="Price" type="number" style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                  <select style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px' }}>
                    <option>Men</option><option>Women</option><option>Kids</option><option>Unisex</option>
                  </select>
                  <input placeholder="Stock Quantity" type="number" style={{ padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                  <textarea placeholder="Description" style={{ gridColumn: '1 / -1', padding: '10px', border: '1px solid var(--border-color)', borderRadius: '6px', minHeight: '80px', resize: 'vertical' }} />
                </div>
                <button className="btn-primary" style={{ marginTop: '15px' }}>Save Product</button>
              </div>
            )}

            <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#fafafa', borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Product</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Category</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Price</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Stock</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Status</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockProducts.map(p => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 500 }}>{p.name}</td>
                      <td style={{ padding: '14px 16px', color: 'var(--text-light)' }}>{p.category}</td>
                      <td style={{ padding: '14px 16px' }}>${p.price}</td>
                      <td style={{ padding: '14px 16px' }}>{p.stock}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500, backgroundColor: p.status === 'Active' ? '#e8f5e9' : '#ffebee', color: p.status === 'Active' ? '#2e7d32' : '#c62828' }}>
                          {p.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', display: 'flex', gap: '8px' }}>
                        <button style={{ padding: '6px 12px', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.8rem' }}>Edit</button>
                        <button style={{ padding: '6px 12px', border: '1px solid #ffcdd2', borderRadius: '4px', fontSize: '0.8rem', color: '#c62828', backgroundColor: '#fff5f5' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="animate-fade-in">
            <h1 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Orders</h1>
            <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#fafafa', borderBottom: '1px solid var(--border-color)' }}>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Order ID</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Customer</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Items</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Total</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Status</th>
                    <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-light)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map(order => (
                    <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 600 }}>{order.id}</td>
                      <td style={{ padding: '14px 16px' }}>{order.customer}</td>
                      <td style={{ padding: '14px 16px' }}>{order.items}</td>
                      <td style={{ padding: '14px 16px', fontWeight: 500 }}>{order.total}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500, backgroundColor: order.status === 'Delivered' ? '#e8f5e9' : order.status === 'Shipped' ? '#e3f2fd' : '#fff3e0', color: order.status === 'Delivered' ? '#2e7d32' : order.status === 'Shipped' ? '#1565c0' : '#ef6c00' }}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <select style={{ padding: '6px', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.8rem' }}>
                          <option>Processing</option><option>Shipped</option><option>Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="animate-fade-in">
            <h1 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Users</h1>
            <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              {[
                { name: 'Sarah Jenkins', email: 'sarah@email.com', orders: 5, joined: 'Jan 2026' },
                { name: 'Mike Rodriguez', email: 'mike@email.com', orders: 3, joined: 'Feb 2026' },
                { name: 'Emily Chen', email: 'emily@email.com', orders: 8, joined: 'Dec 2025' },
              ].map(user => (
                <div key={user.email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color: '#1565c0' }}>
                      {user.name[0]}
                    </div>
                    <div>
                      <p style={{ fontWeight: 500 }}>{user.name}</p>
                      <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{user.email}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.9rem' }}>{user.orders} orders</p>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>Joined {user.joined}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
