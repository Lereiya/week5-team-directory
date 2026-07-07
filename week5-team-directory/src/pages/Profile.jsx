import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

// Your Kenyan names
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

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // ✅ Fetch individual user from API
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
        // ❌ To test error, change to:
        // const response = await fetch(`https://jsonplaceholder.typicode.com/userz/${id}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Replace name with Kenyan name
        const userIndex = parseInt(id) - 1;
        const updatedUser = {
          ...data,
          name: kenyanNames[userIndex] || data.name
        };
        
        setUser(updatedUser);
      } catch (err) {
        setError(err.message);
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div style={styles.container}>
        <div className="loading">
          <p>⏳ Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div className="error">
          <p>❌ Error loading user: {error}</p>
          <Link to="/" style={styles.backLink}>
            ← Back to Directory
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={styles.container}>
        <h2 style={styles.notFound}>User not found</h2>
        <Link to="/" style={styles.backLink}>
          ← Back to Directory
        </Link>
      </div>
    );
  }

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=FFFFFF&size=150`;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={avatarUrl} alt={user.name} style={styles.avatar} />
        <h1 style={styles.name}>{user.name}</h1>
        <p style={styles.email}>📧 {user.email}</p>
        <p style={styles.phone}>📞 {user.phone}</p>
        <p style={styles.website}>🌐 {user.website}</p>
        
        <div style={styles.section}>
          <h3>🏢 Company</h3>
          <p style={styles.company}>{user.company.name}</p>
          <p style={styles.catchPhrase}>"{user.company.catchPhrase}"</p>
        </div>
        
        <div style={styles.section}>
          <h3>📍 Address</h3>
          <p>{user.address.street}, {user.address.suite}</p>
          <p>{user.address.city}, {user.address.zipcode}</p>
        </div>
        
        <Link to="/" style={styles.backLink}>
          ← Back to Directory
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  card: {
    backgroundColor: 'white',
    padding: '2.5rem',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    border: '1px solid #e2e8f0',
  },
  avatar: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
    margin: '0 auto 1rem',
    display: 'block',
  },
  name: {
    fontSize: '2rem',
    textAlign: 'center',
    margin: '0.5rem 0 0.25rem',
    color: '#0f172a',
  },
  email: {
    textAlign: 'center',
    color: '#3b82f6',
    margin: '0.25rem 0',
  },
  phone: {
    textAlign: 'center',
    color: '#475569',
    margin: '0.25rem 0',
  },
  website: {
    textAlign: 'center',
    color: '#475569',
    margin: '0.25rem 0 1.5rem',
  },
  section: {
    marginTop: '1.5rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid #e2e8f0',
  },
  company: {
    fontWeight: '500',
    color: '#0f172a',
  },
  catchPhrase: {
    fontStyle: 'italic',
    color: '#475569',
    marginTop: '0.25rem',
  },
  backLink: {
    display: 'block',
    textAlign: 'center',
    marginTop: '2rem',
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: '500',
    padding: '0.5rem',
    transition: '0.2s',
  },
  notFound: {
    textAlign: 'center',
    color: '#dc2626',
    marginTop: '2rem',
  },
};

export default Profile;