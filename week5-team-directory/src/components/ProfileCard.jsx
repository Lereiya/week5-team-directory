import { Link } from 'react-router-dom';

function ProfileCard({ user }) {
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=FFFFFF&size=150`;
  
  return (
    <div style={styles.card}>
      <img src={avatarUrl} alt={user.name} style={styles.avatar} />
      <h3 style={styles.name}>{user.name}</h3>
      <p style={styles.email}>{user.email}</p>
      <p style={styles.company}>{user.company.name}</p>
      <Link to={`/profile/${user.id}`} style={styles.link}>
        View Profile
      </Link>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '1.5rem',
    textAlign: 'center',
    width: '220px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    backgroundColor: 'white',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '0.75rem',
  },
  name: {
    margin: '0.5rem 0 0.25rem',
    fontSize: '1.1rem',
    color: '#0f172a',
  },
  email: {
    margin: '0.25rem 0',
    color: '#64748b',
    fontSize: '0.85rem',
  },
  company: {
    margin: '0.25rem 0 1rem',
    color: '#475569',
    fontSize: '0.85rem',
    fontStyle: 'italic',
  },
  link: {
    display: 'inline-block',
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.4rem 1rem',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: '0.2s',
  },
};

export default ProfileCard;