import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge } from 'react-bootstrap';
import { FaStar, FaUtensils, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import SearchBar from '../components/SearchBar';
import apiService from '../services/apiService';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [location, setLocation] = useState('');

  const handleSearch = async (searchLocation) => {
    if (!searchLocation.trim()) return;
    
    setLoading(true);
    setError('');
    setSearchPerformed(true);
    setLocation(searchLocation);
    
    try {
      const response = await restaurantsAPI.search(searchLocation);
      setRestaurants(response.data.data.businesses || []);
    } catch (err) {
      setError('Failed to search restaurants. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderPrice = (price) => {
    if (!price) return 'Price not available';
    return (
      <span className="text-success">
        {Array.from({ length: price.length }, (_, i) => (
          <FaDollarSign key={i} size={12} />
        ))}
      </span>
    );
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={index < rating ? 'text-warning' : 'text-muted'}
      />
    ));
  };

  return (
    <div className="app-container" style={{ paddingTop: '100px' }}>
      <Container>
        {/* Header */}
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <div className="d-flex align-items-center justify-content-center mb-3">
              <FaUtensils size={40} className="text-white me-3" />
              <h1 className="text-white fw-bold">Restaurant Reviews</h1>
            </div>
            <p className="text-white-50 lead">
              Discover and review restaurants in your area
            </p>
          </Col>
        </Row>

        {/* Search Bar */}
        <Row className="justify-content-center mb-5">
          <Col lg={6}>
            <SearchBar
              onSearch={handleSearch}
              placeholder="Enter city or location..."
            />
          </Col>
        </Row>

        {/* Error Alert */}
        {error && (
          <Row className="justify-content-center mb-4">
            <Col lg={6}>
              <Alert variant="danger" className="text-center">
                {error}
              </Alert>
            </Col>
          </Row>
        )}

        {/* Loading Spinner */}
        {loading && (
          <Row className="justify-content-center">
            <Col className="text-center">
              <Spinner animation="border" variant="light" />
            </Col>
          </Row>
        )}

        {/* Results */}
        {!loading && searchPerformed && (
          <Row>
            <Col>
              <h3 className="text-white mb-4">
                {restaurants.length > 0 
                  ? `Found ${restaurants.length} restaurants in ${location}`
                  : `No restaurants found in ${location}`
                }
              </h3>
              
              <Row className="g-4">
                {restaurants.map((restaurant, index) => (
                  <Col key={restaurant.id} md={6} lg={4}>
                    <Card className="custom-card h-100 fade-in" 
                          style={{animationDelay: `${index * 0.1}s`}}>
                      <Card.Img 
                        variant="top" 
                        src={
                          restaurant.image_url 
                            ? restaurant.image_url
                            : 'https://via.placeholder.com/300x200?text=No+Image'
                        }
                        style={{ height: '200px', objectFit: 'cover' }}
                        alt={restaurant.name}
                      />
                      <Card.Body className="d-flex flex-column">
                        <Card.Title className="h6">
                          {restaurant.name}
                        </Card.Title>
                        
                        <div className="d-flex align-items-center mb-2">
                          {renderStars(restaurant.rating)}
                          <small className="ms-2 text-muted">
                            ({restaurant.review_count} reviews)
                          </small>
                        </div>
                        
                        <div className="mb-2">
                          {restaurant.categories?.map(cat => (
                            <Badge 
                              key={cat.title} 
                              bg="secondary" 
                              className="me-1 mb-1"
                            >
                              {cat.title}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="d-flex align-items-center text-muted small mb-2">
                          <FaMapMarkerAlt className="me-1" />
                          {restaurant.location?.address1}, {restaurant.location?.city}
                        </div>
                        
                        <div className="d-flex align-items-center text-muted small mb-3">
                          {renderPrice(restaurant.price)}
                          <span className="ms-2">• {restaurant.display_phone}</span>
                        </div>
                        
                        <div className="mt-auto">
                          <Button 
                            variant="primary" 
                            size="sm" 
                            className="w-100"
                            onClick={() => window.location.href = `/add-review?itemId=${restaurant.id}&itemTitle=${encodeURIComponent(restaurant.name)}&itemType=restaurant`}
                          >
                            <FaStar className="me-1" />
                            Write Review
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        )}

        {/* Initial State */}
        {!searchPerformed && !loading && (
          <Row className="justify-content-center">
            <Col lg={6} className="text-center">
              <Card className="custom-card">
                <Card.Body className="py-5">
                  <FaUtensils size={50} className="text-muted mb-3" />
                  <h4 className="text-muted">Find Restaurants</h4>
                  <p className="text-muted">
                    Enter a city or location to discover restaurants and share your dining experiences
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Restaurants;