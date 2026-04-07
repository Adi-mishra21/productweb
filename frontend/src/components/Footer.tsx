const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '40px 20px', textAlign: 'center', marginTop: '40px' }}>
      <div className="container">
        <h2 style={{ marginBottom: '20px' }}>KHILADI CLOTHING</h2>
        <p style={{ color: '#ccc', marginBottom: '20px' }}>Premium clothing for the modern individual.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
          <a href="#" style={{ color: 'white' }}>Instagram</a>
          <a href="#" style={{ color: 'white' }}>Twitter</a>
          <a href="#" style={{ color: 'white' }}>Facebook</a>
        </div>
        <p style={{ color: '#666', fontSize: '0.9rem' }}>&copy; {new Date().getFullYear()} Khiladi Clothing. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
