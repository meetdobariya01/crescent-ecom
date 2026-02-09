import './App.css';
import Header from './components/header/header';

function App() {
  return (
    <div className="App">
      <Header />
      {/* Main Content */}
      <main style={{ paddingTop: '100px', minHeight: '100vh', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#1e293b', marginBottom: '16px' }}>Welcome to Crescent Store</h1>
          <p style={{ fontSize: '1.1rem', color: '#64748b' }}>Your premium e-commerce destination</p>
        </div>
      </main>
    </div>
  );
}

export default App;
