import { useState, useEffect } from 'react';
import ProfileCard from '../components/ProfileCard';

// Your custom Kenyan names mapped to API users
const kenyanNames = [
  "Edwin Passerian",
  "Getrude Mageka",
  "Clinton Onzere",
  "Collins Kimani",
  "Mike Muthomi",
  "Jane Njema",
  "Everlyne Nyawira",
  "Sandra Kimaru",
  "Cynthia Knight",
  "Emma Wanjiku"
];

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // ✅ Fetch from live API
       const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // ❌ To test error, change to:
        // const response = await fetch('https://jsonplaceholder.typicode.com/userz');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Replace names with Kenyan names while keeping all other data
        const updatedUsers = data.map((user, index) => ({
          ...user,
          name: kenyanNames[index % kenyanNames.length] // Cycle through names if needed
        }));
        
        setUsers(updatedUsers);
      } catch (err) {
        setError(err.message);
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Loading State
  if (loading) {
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>🇰🇪 Our Team Directory</h1>
        <div className="loading">
          <p>⏳ Loading team members...</p>
        </div>
      </div>
    );
  }

  // ✅ Error State
  if (error) {
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>🇰🇪 Our Team Directory</h1>
        <div className="error">
          <p>❌ Error: {error}</p>
          <p style={styles.errorSubtext}>Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🇰🇪 Our Team Directory</h1>
      
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="🔍 Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <span style={styles.resultCount}>
          {filteredUsers.length} member{filteredUsers.length !== 1 ? 's' : ''} found
        </span>
      </div>

      <div style={styles.grid}>
        {filteredUsers.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
      
      {filteredUsers.length === 0 && (
        <p style={styles.noResults}>No members found matching "{searchTerm}"</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  heading: {
    fontSize: '2.5rem',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  searchInput: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    width: '300px',
    maxWidth: '100%',
    transition: 'border-color 0.2s',
  },
  resultCount: {
    color: '#64748b',
    fontSize: '0.95rem',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '2rem',
    paddingBottom: '2rem',
  },
  noResults: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: '1.2rem',
    marginTop: '2rem',
  },
  errorSubtext: {
    fontSize: '1rem',
    color: '#94a3b8',
    marginTop: '0.5rem',
  },
};

export default Home;