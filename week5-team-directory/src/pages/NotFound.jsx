import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.code}>404</h1>
        <h2 style={styles.title}>Page Not Found</h2>
        <p style={styles.text}>
          Oops! The page you're looking for doesn't exist.
        </p>
        <Link to="/" style={styles.link}>
          ← Go back home
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '3rem auto',
    padding: '0 1.5rem',
  },
  card: {
    backgroundColor: 'white',
    padding: '3rem 2rem',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    border: '1px solid #e2e8f0',
    textAlign: 'center',
  },
  code: {
    fontSize: '6rem',
    fontWeight: '700',
    color: '#3b82f6',
    margin: '0',
    lineHeight: '1',
  },
  title: {
    fontSize: '2rem',
    color: '#0f172a',
    margin: '0.5rem 0',
  },
  text: {
    fontSize: '1.1rem',
    color: '#64748b',
    marginBottom: '2rem',
  },
  link: {
    display: 'inline-block',
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.6rem 1.8rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: '0.2s',
  },
};

export default NotFound;