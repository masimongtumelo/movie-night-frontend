import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button, Badge, Dropdown } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function CustomNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mock user for demo - Lesotho specific
  const currentUser = { 
    displayName: "Maseru Foodie", 
    uid: "demo-user",
    userName: "🍽️ Lesotho Explorer",
    reviewCount: 4
  };

  const handleLogout = () => {
    // In real app, this would handle actual logout
    alert('🇱🇸 Logged out successfully!');
    navigate('/');
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <Navbar 
      expand="lg" 
      className={`navbar-restaurant ${scrolled ? 'scrolled' : ''}`} 
      fixed="top"
      style={{
        background: scrolled 
          ? 'rgba(15, 15, 26, 0.95)' 
          : 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 107, 53, 0.2)' : 'none',
        transition: 'all 0.3s ease'
      }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand glow-text">
          <span style={{ fontSize: '1.8rem', marginRight: '8px' }}>🏔️</span>
          <strong>Lesotho Food Guide</strong>
          <Badge bg="primary" className="ms-2 small" style={{ 
            background: 'var(--gradient-primary)',
            fontSize: '0.6rem'
          }}>
            🇱🇸
          </Badge>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0">
          <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={`nav-link ${isActiveRoute('/') ? 'active' : ''}`}
              style={{
                color: isActiveRoute('/') ? 'var(--color-delicious)' : 'white',
                fontWeight: isActiveRoute('/') ? 'bold' : 'normal'
              }}
            >
              <span style={{ fontSize: '1.2rem', marginRight: '5px' }}>🏠</span>
              Home
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/restaurants" 
              className={`nav-link ${isActiveRoute('/restaurants') ? 'active' : ''}`}
              style={{
                color: isActiveRoute('/restaurants') ? 'var(--color-delicious)' : 'white',
                fontWeight: isActiveRoute('/restaurants') ? 'bold' : 'normal'
              }}
            >
              <span style={{ fontSize: '1.2rem', marginRight: '5px' }}>🍽️</span>
              Lesotho Restaurants
              <Badge bg="success" className="ms-1 small">6</Badge>
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/my-reviews" 
              className={`nav-link ${isActiveRoute('/my-reviews') ? 'active' : ''}`}
              style={{
                color: isActiveRoute('/my-reviews') ? 'var(--color-delicious)' : 'white',
                fontWeight: isActiveRoute('/my-reviews') ? 'bold' : 'normal'
              }}
            >
              <span style={{ fontSize: '1.2rem', marginRight: '5px' }}>⭐</span>
              My Reviews
              {currentUser.reviewCount > 0 && (
                <Badge bg="primary" className="ms-1 small">{currentUser.reviewCount}</Badge>
              )}
            </Nav.Link>
          </Nav>
          
          <Nav className="align-items-center">
            {/* Add Review Button */}
            <Nav.Link as={Link} to="/add-review" className="nav-link me-3">
              <Button className="btn-restaurant btn-primary-restaurant">
                <span style={{ fontSize: '1.2rem', marginRight: '5px' }}>✍️</span>
                Add Review
              </Button>
            </Nav.Link>

            {/* User Dropdown */}
            <Dropdown align="end">
              <Dropdown.Toggle 
                variant="outline-light" 
                id="dropdown-basic"
                className="btn-restaurant d-flex align-items-center"
                style={{
                  border: '1px solid rgba(255, 107, 53, 0.3)',
                  background: 'rgba(255, 255, 255, 0.1)'
                }}
              >
                <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>👤</span>
                <span className="d-none d-md-inline">{currentUser.displayName}</span>
              </Dropdown.Toggle>

              <Dropdown.Menu className="dropdown-menu-restaurant">
                <Dropdown.Header className="text-center">
                  <div style={{ fontSize: '2rem' }}>👤</div>
                  <strong>{currentUser.userName}</strong>
                  <div className="text-muted small">{currentUser.displayName}</div>
                </Dropdown.Header>
                
                <Dropdown.Divider />
                
                <Dropdown.Item 
                  as={Link} 
                  to="/my-reviews"
                  className="dropdown-item-restaurant"
                >
                  <span style={{ fontSize: '1.1rem', marginRight: '8px' }}>⭐</span>
                  My Reviews
                  <Badge bg="primary" className="ms-2">{currentUser.reviewCount}</Badge>
                </Dropdown.Item>
                
                <Dropdown.Item 
                  as={Link} 
                  to="/profile"
                  className="dropdown-item-restaurant"
                >
                  <span style={{ fontSize: '1.1rem', marginRight: '8px' }}>👤</span>
                  Profile Settings
                </Dropdown.Item>

                <Dropdown.Item 
                  as={Link} 
                  to="/favorites"
                  className="dropdown-item-restaurant"
                >
                  <span style={{ fontSize: '1.1rem', marginRight: '8px' }}>❤️</span>
                  Favorite Restaurants
                </Dropdown.Item>
                
                <Dropdown.Divider />
                
                <Dropdown.Item 
                  onClick={handleLogout}
                  className="dropdown-item-restaurant text-danger"
                >
                  <span style={{ fontSize: '1.1rem', marginRight: '8px' }}>🚪</span>
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>

      <style>{`
        .navbar-restaurant {
          padding: 0.8rem 0;
          transition: all 0.3s ease;
        }
        
        .navbar-restaurant.scrolled {
          padding: 0.5rem 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        
        .nav-link {
          color: white !important;
          font-weight: 500;
          margin: 0 0.5rem;
          padding: 0.5rem 1rem !important;
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        
        .nav-link:hover {
          background: rgba(255, 107, 53, 0.1);
          transform: translateY(-2px);
        }
        
        .nav-link.active {
          background: var(--gradient-primary);
          color: white !important;
          box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
        }
        
        .navbar-brand {
          font-size: 1.5rem;
          font-weight: bold;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .dropdown-menu-restaurant {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          border: 1px solid rgba(255, 107, 53, 0.3);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(10px);
        }
        
        .dropdown-item-restaurant {
          color: white !important;
          padding: 0.75rem 1rem;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
        }
        
        .dropdown-item-restaurant:hover {
          background: rgba(255, 107, 53, 0.2) !important;
          color: var(--color-delicious) !important;
          transform: translateX(5px);
        }
        
        .dropdown-header {
          color: var(--color-delicious) !important;
          font-weight: bold;
        }
        
        @media (max-width: 991px) {
          .nav-link {
            margin: 0.2rem 0;
            text-align: center;
          }
          
          .navbar-nav .btn-restaurant {
            margin: 0.5rem 0;
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </Navbar>
  );
}

export default CustomNavbar;