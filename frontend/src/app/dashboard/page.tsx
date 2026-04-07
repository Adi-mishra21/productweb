'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/utils/supabase';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      setUser(session.user);
      setLoading(false);
    };
    getUser();
  }, [router]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <p style={{ color: 'var(--text-light)' }}>Loading...</p>
      </div>
    );
  }

  const mockOrders = [
    { id: '#KH-1042', date: 'Mar 28, 2026', status: 'Delivered', total: '$155.00', items: 3 },
    { id: '#KH-1039', date: 'Mar 15, 2026', status: 'Shipped', total: '$85.00', items: 1 },
    { id: '#KH-1031', date: 'Feb 20, 2026', status: 'Delivered', total: '$210.00', items: 4 },
  ];

  const tabs = [
    { key: 'orders', label: 'Order History' },
    { key: 'wishlist', label: 'Wishlist' },
    { key: 'settings', label: 'Account Settings' },
  ];

  return (
    <div className="container section animate-fade-in">
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '40px' }}>
        <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700 }}>
          {(user?.user_metadata?.full_name || user?.email || 'U')[0].toUpperCase()}
        </div>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '2px' }}>{user?.user_metadata?.full_name || 'User'}</h1>
          <p style={{ color: 'var(--text-light)' }}>{user?.email}</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0', borderBottom: '2px solid var(--border-color)', marginBottom: '30px' }}>
        {tabs.map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{ padding: '12px 24px', fontWeight: 500, borderBottom: activeTab === tab.key ? '2px solid var(--primary-color)' : '2px solid transparent', marginBottom: '-2px', color: activeTab === tab.key ? 'var(--primary-color)' : 'var(--text-light)', transition: 'all 0.2s ease' }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          {mockOrders.map(order => (
            <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: 'var(--secondary-color)', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '12px' }}>
              <div>
                <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>{order.id}</h4>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{order.date} · {order.items} items</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 500, backgroundColor: order.status === 'Delivered' ? '#e8f5e9' : '#fff3e0', color: order.status === 'Delivered' ? '#2e7d32' : '#ef6c00' }}>
                  {order.status}
                </span>
                <p style={{ fontWeight: 600, marginTop: '6px' }}>{order.total}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Wishlist Tab */}
      {activeTab === 'wishlist' && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-light)' }}>
          <p style={{ fontSize: '3rem', marginBottom: '15px' }}>🤍</p>
          <p style={{ fontSize: '1.1rem', marginBottom: '10px' }}>Your wishlist is empty</p>
          <p style={{ fontSize: '0.9rem' }}>Browse products and click the heart to save items here.</p>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div style={{ maxWidth: '500px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 500 }}>Display Name</label>
            <input type="text" defaultValue={user?.user_metadata?.full_name || ''} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', outline: 'none' }} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 500 }}>Email</label>
            <input type="email" defaultValue={user?.email || ''} disabled style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '6px', outline: 'none', backgroundColor: '#f5f5f5', color: 'var(--text-light)' }} />
          </div>
          <button className="btn-primary">Save Changes</button>
        </div>
      )}
    </div>
  );
}
