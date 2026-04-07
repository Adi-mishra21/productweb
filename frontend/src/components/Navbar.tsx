'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link href="/">KHILADI</Link>
      </div>
      <ul className="nav-links">
        <li><Link href="/products/men" className="nav-link">Men</Link></li>
        <li><Link href="/products/women" className="nav-link">Women</Link></li>
        <li><Link href="/products/kids" className="nav-link">Kids</Link></li>
        <li><Link href="/products" className="nav-link">All Products</Link></li>
      </ul>
      <div className="nav-icons">
        {user ? (
          <>
            <Link href="/dashboard" className="nav-link" style={{ fontSize: '0.9rem', fontWeight: 500 }}>
              {user.user_metadata?.full_name || user.email?.split('@')[0]}
            </Link>
            <button onClick={handleLogout} className="nav-link" style={{ fontSize: '0.9rem' }}>Logout</button>
          </>
        ) : (
          <Link href="/login" className="nav-link">Login</Link>
        )}
        <Link href="/cart" className="nav-link">🛒 Cart</Link>
      </div>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ display: 'none', fontSize: '1.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
      >
        ☰
      </button>
    </nav>
  );
};

export default Navbar;
