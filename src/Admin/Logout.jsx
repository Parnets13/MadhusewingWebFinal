import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Spinner } from 'react-bootstrap';

const Logout = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear admin authentication from localStorage
    localStorage.removeItem("adminAuthenticated");
    localStorage.removeItem("adminEmail");
    
    // Dispatch custom event to notify AdminProtectedRoute
    window.dispatchEvent(new Event("adminAuthChange"));
    
    // Clear user authentication if exists
    if (setIsAuthenticated) {
      setIsAuthenticated(false);
    }

    // Simulating a short delay before redirecting (optional)
    setTimeout(() => {
      navigate('/admin');
    }, 1000);
  }, [setIsAuthenticated, navigate]);

  return (
    <Container className="d-flex flex-column justify-content-center align-items-center vh-100">
      <h2 className="text-primary mb-3">Logging out...</h2>
      <Spinner animation="border" variant="primary" />
    </Container>
  );
};

export default Logout;
