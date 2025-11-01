import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import RatingSystem from '../components/RatingSystem';
import apiService from '../services/apiService';

function AddReview() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    restaurantId: '',
    rating: 0,
    comment: '',
    priceRange: 'M200-M400'
  });

  // Get current user from localStorage
  const getCurrentUser = () => {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      return JSON.parse(userData);
    }
    // If no user, create a demo user for testing
    const demoUser = {
      uid: `user-${Date.now()}`,
      displayName: 'Food Explorer',
      email: 'user@example.com'
    };
    localStorage.setItem('currentUser', JSON.stringify(demoUser));
    return demoUser;
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch restaurants from backend
      const restaurantsData = await apiService.getAllRestaurants();
      setRestaurants(restaurantsData);
    } catch (error) {
      console.error('Error loading restaurants:', error);
      setError('Failed to load restaurants. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (newRating) => {
    setFormData({ ...formData, rating: newRating });
  };

  const getSelectedRestaurant = () => {
    return restaurants.find(rest => rest.id === formData.restaurantId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.rating === 0) {
      alert('Please select a rating for your dining experience');
      return;
    }

    if (!formData.restaurantId) {
      alert('Please select a restaurant');
      return;
    }

    if (!formData.comment.trim()) {
      alert('Please write a review comment');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const currentUser = getCurrentUser();
      if (!currentUser) return;

      const selectedRestaurant = getSelectedRestaurant();
      
      // Create review object
      const reviewData = {
        restaurantId: formData.restaurantId,
        restaurantName: selectedRestaurant?.name,
        rating: formData.rating,
        comment: formData.comment,
        priceRange: formData.priceRange,
        userId: currentUser.uid,
        userName: currentUser.displayName || 'Food Explorer',
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString()
      };

      // Submit to backend API
      await apiService.addReview(reviewData);
      
      setSuccess(true);
      
      // Reset form
      setFormData({ 
        restaurantId: '', 
        rating: 0, 
        comment: '', 
        priceRange: 'M200-M400' 
      });

      // Redirect to restaurant detail page after 2 seconds
      setTimeout(() => {
        navigate(`/restaurant/${formData.restaurantId}`);
      }, 2000);

    } catch (error) {
      console.error('Error submitting review:', error);
      setError('Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const getPriceRangeColor = (priceRange) => {
    if (!priceRange) return 'secondary';
    if (priceRange.includes('M100') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M200') || priceRange.includes('M250')) return 'warning';
    if (priceRange.includes('M400') || priceRange.includes('M600')) return 'danger';
    return 'secondary';
  };

  const getRatingDescription = (rating) => {
    switch(rating) {
      case 1: return 'Poor! ❌';
      case 2: return 'Fair! 👌';
      case 3: return 'Good! 🙂';
      case 4: return 'Very Good! 👍';
      case 5: return 'Excellent! 🌟';
      default: return '';
    }
  };

  if (loading) {
    return (
      <div style={{ 
        paddingTop: '80px', 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)'
      }}>
        <Container>
          <div className="text-center py-5">
            <div className="loading-spinner"></div>
            <p className="text-white mt-3">🍽️ Loading restaurants...</p>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ 
      paddingTop: '80px', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            {success && (
              <Alert variant="success" className="mb-4 text-center">
                <h4>🎉 Review Submitted Successfully!</h4>
                <p className="mb-0">
                  Thank you for sharing your dining experience! Redirecting to restaurant page...
                </p>
              </Alert>
            )}

            {error && !success && (
              <Alert variant="danger" className="mb-4">
                <strong>❌ Error:</strong> {error}
              </Alert>
            )}

            <Card className="form-restaurant shadow-lg ultimate-glow">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h2 className="glow-text">✍️ Add Restaurant Review</h2>
                  <p className="text-delicious fs-5">
                    Share your dining experience with the community
                  </p>
                  <Badge bg="primary" className="fs-6 p-2 mt-2">
                    🍽️ Food Guide
                  </Badge>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold text-white fs-5">
                      🏪 Select Restaurant
                    </Form.Label>
                    <Form.Select
                      value={formData.restaurantId}
                      onChange={(e) => setFormData({ ...formData, restaurantId: e.target.value })}
                      required
                      className="form-control-restaurant"
                      disabled={submitting}
                    >
                      <option value="">Choose a restaurant...</option>
                      {restaurants.map(restaurant => (
                        <option key={restaurant.id} value={restaurant.id}>
                          {restaurant.name} - {restaurant.cuisine} • {restaurant.address}
                        </option>
                      ))}
                    </Form.Select>
                    {formData.restaurantId && (
                      <div className="mt-2">
                        <Card className="bg-dark border-secondary">
                          <Card.Body className="p-3">
                            <Row>
                              <Col md={3}>
                                <img 
                                  src={getSelectedRestaurant()?.image} 
                                  alt={getSelectedRestaurant()?.name}
                                  className="img-fluid rounded"
                                  style={{ height: '80px', objectFit: 'cover', width: '100%' }}
                                  onError={(e) => {
                                    e.target.src = `https://via.placeholder.com/80x60/ff6b35/ffffff?text=🍽️`;
                                  }}
                                />
                              </Col>
                              <Col md={9}>
                                <h6 className="text-delicious mb-1">{getSelectedRestaurant()?.name}</h6>
                                <p className="text-white small mb-1">{getSelectedRestaurant()?.description}</p>
                                <div className="d-flex gap-2">
                                  <Badge bg="success" className="small">
                                    🍽️ {getSelectedRestaurant()?.cuisine}
                                  </Badge>
                                  <Badge bg={getPriceRangeColor(getSelectedRestaurant()?.priceRange)} className="small">
                                    💰 {getSelectedRestaurant()?.priceRange}
                                  </Badge>
                                </div>
                              </Col>
                            </Row>
                          </Card.Body>
                        </Card>
                      </div>
                    )}
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold text-white fs-5">
                      💰 Price Range
                    </Form.Label>
                    <Form.Select
                      value={formData.priceRange}
                      onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                      className="form-control-restaurant"
                      disabled={submitting}
                    >
                      <option value="M100-M200">M100-M200 - Budget Friendly</option>
                      <option value="M200-M400">M200-M400 - Moderate</option>
                      <option value="M400-M600">M400-M600 - Premium</option>
                      <option value="M600+">M600+ - Fine Dining</option>
                    </Form.Select>
                    <Form.Text className="text-muted">
                      💡 Average meal cost for one person
                    </Form.Text>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold text-white fs-5">
                      ⭐ Your Rating {formData.rating > 0 && `- ${formData.rating}/5 stars`}
                    </Form.Label>
                    <div className="text-center mt-3">
                      <RatingSystem 
                        onRatingChange={handleRatingChange}
                        initialRating={formData.rating}
                        size="large"
                      />
                      {formData.rating > 0 && (
                        <div className="text-delicious mt-2 fs-6">
                          <strong>You rated: {formData.rating}/5 stars - {getRatingDescription(formData.rating)}</strong>
                        </div>
                      )}
                    </div>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold text-white fs-5">
                      💬 Your Dining Experience
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                      required
                      className="form-control-restaurant"
                      placeholder="Share your dining experience...

• What dishes did you try?
• How was the service and atmosphere?
• What made this restaurant stand out?
• Any recommendations for other visitors?
• How does it compare to other dining experiences?

Be detailed and honest to help other food lovers!"
                      disabled={submitting}
                    />
                    <Form.Text className="text-muted">
                      ✨ Tip: Mention specific dishes, service quality, ambiance, and value for money
                    </Form.Text>
                  </Form.Group>

                  <div className="d-grid gap-2">
                    <Button
                      type="submit"
                      className="btn-restaurant btn-primary-restaurant"
                      size="lg"
                      disabled={submitting || success}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Submitting Review...
                        </>
                      ) : success ? (
                        '✅ Review Submitted!'
                      ) : (
                        '🚀 Submit Restaurant Review'
                      )}
                    </Button>
                    
                    <Button
                      variant="outline-secondary"
                      className="btn-restaurant"
                      onClick={() => navigate('/restaurants')}
                      disabled={submitting}
                    >
                      🍽️ Browse More Restaurants
                    </Button>
                  </div>
                </Form>

                {/* Review Guidelines */}
                <Card className="mt-4 bg-dark border-warning">
                  <Card.Body>
                    <h6 className="text-warning mb-3">📝 Review Guidelines</h6>
                    <ul className="text-white small mb-0">
                      <li>Share authentic experiences with cuisine and local flavors</li>
                      <li>Be specific about dishes and ingredients</li>
                      <li>Mention service quality and authenticity</li>
                      <li>Provide helpful insights for both locals and visitors</li>
                      <li>Keep reviews respectful and constructive</li>
                    </ul>
                  </Card.Body>
                </Card>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default AddReview;