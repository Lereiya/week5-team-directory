import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <NavLink
        to="/"
        style={({ isActive }) => ({
          ...styles.link,
          ...(isActive ? styles.active : {}),
        })}
      >
        Home
      </NavLink>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    gap: '2rem',
    padding: '1rem 2rem',
    backgroundColor: '#1e293b',
    marginBottom: '2rem',
  },
  link: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '1.2rem',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    transition: '0.2s',
  },
  active: {
    color: 'white',
    backgroundColor: '#3b82f6',
  },
};

export default Navbar;