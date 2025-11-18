import { Link } from 'react-router-dom';
import useUserStore from '../../Stores/UserStore';

const Home = () => {
  const { user, role = 'guest' } = useUserStore();
  const isAuthenticated = !!user;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {isAuthenticated ? (
        // Authenticated user view
        <div>
          <h1>Welcome back, {user?.name || 'User'}!</h1>
          <p>You are logged in as a {role}</p>
          <div>
            <h2>Your Dashboard</h2>
            <p>Here you can see your personalized content and manage your account.</p>
            <div style={{ marginTop: '20px' }}>
              <Link to="/profile" style={{ marginRight: '10px', padding: '10px 20px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                View Profile
              </Link>
              <Link to="/notifications" style={{ marginRight: '10px', padding: '10px 20px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                Notifications
              </Link>
              <Link to="/preferences" style={{ padding: '10px 20px', backgroundColor: '#ffc107', color: 'black', textDecoration: 'none', borderRadius: '5px' }}>
                Preferences
              </Link>
            </div>
          </div>
        </div>
      ) : (
        // Guest user view
        <div>
          <h1>Welcome to Our Platform</h1>
          <p>Discover amazing features and services</p>
          <div>
            <h2>Get Started</h2>
            <p>Sign up or log in to access your personalized experience.</p>
            <div style={{ marginTop: '20px' }}>
              <Link to="/login" style={{ marginRight: '10px', padding: '10px 20px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                Login
              </Link>
              <Link to="/signup" style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;