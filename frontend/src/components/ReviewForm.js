import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Card, Alert, Badge, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import RatingSystem from './RatingSystem';

const ReviewForm = ({ onSubmit, onCancel, initialData = {}, restaurant, mode = 'create' }) => {
  const navigate = useNavigate();
  
  // Mock user for demo
  const currentUser = { 
    uid: "demo-user", 
    displayName: "Maseru Foodie",
    userName: "🍽️ Lesotho Explorer"
  };

  const [formData, setFormData] = useState({
    restaurantId: initialData.restaurantId || (restaurant?.id || ''),
    restaurantName: initialData.restaurantName || (restaurant?.name || ''),
    rating: initialData.rating || 0,
    comment: initialData.comment || '',
    priceRange: initialData.priceRange || 'M200-M400'
  });
  
  const [errors, setErrors] = useState({});
  const [showRestaurantModal, setShowRestaurantModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // 🇱🇸 LESOTHO RESTAURANT DATA
  const mockRestaurants = [
    {
      id: 1,
      name: "🍝 Roma Italian Maseru",
      cuisine: "Italian",
      rating: 4.5,
      totalReviews: 127,
      priceRange: "M150-M300",
      address: "123 Pioneer Road, Maseru Central",
      description: "Authentic Italian cuisine with homemade pasta and wood-fired pizzas.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "🌶️ Maseru Spice House",
      cuisine: "Indian",
      rating: 4.8,
      totalReviews: 89,
      priceRange: "M180-M350",
      address: "456 Parliament Street, Maseru",
      description: "Exotic Indian flavors with traditional recipes.",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "🍣 Tokyo Sushi Maseru",
      cuisine: "Japanese", 
      rating: 4.3,
      totalReviews: 203,
      priceRange: "M250-M500",
      address: "789 Kingsway, Maseru",
      description: "Fresh sushi and authentic Japanese cuisine.",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      name: "🍖 Lesotho Butchery & Grill",
      cuisine: "Basotho",
      rating: 4.6,
      totalReviews: 156,
      priceRange: "M120-M280",
      address: "321 Kingsway, Maseru",
      description: "Authentic Basotho cuisine featuring traditional meat dishes.",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      name: "🏔️ Maluti Mountain Restaurant",
      cuisine: "Basotho",
      rating: 4.7,
      totalReviews: 98,
      priceRange: "M180-M400",
      address: "55 Maluti Mountains Road, Thaba-Bosiu",
      description: "Traditional Lesotho dishes with breathtaking mountain views.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop"
    },
    {
      id: 6, 
      name: "👑 Royal Basotho Kitchen",
      cuisine: "Basotho",
      rating: 4.9,
      totalReviews: 215,
      priceRange: "M300-M600",
      address: "78 Royal Palace Road, Maseru",
      description: "Upscale Basotho dining experience.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop"
    }
  ];

  useEffect(() => {
    if (restaurant) {
      setFormData(prev => ({
        ...prev,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name
      }));
    }
  }, [restaurant]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.restaurantId) newErrors.restaurantId = 'Please select a Lesotho restaurant';
    if (formData.rating === 0) newErrors.rating = 'Please select a rating for your dining experience';
    if (!formData.comment.trim()) newErrors.comment = 'Please share your Lesotho dining experience';
    if (formData.comment.length < 10) newErrors.comment = 'Review should be at least 10 characters long';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      // Create complete review object
      const reviewData = {
        ...formData,
        id: initialData.id || Date.now(),
        userId: currentUser.uid,
        userName: currentUser.userName,
        date: new Date().toISOString().split('T')[0],
        restaurant: mockRestaurants.find(r => r.id === parseInt(formData.restaurantId))
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (onSubmit) {
        onSubmit(reviewData);
      } else {
        // Default behavior - show success and redirect
        alert('🎉 Review submitted successfully! Thank you for sharing your Lesotho dining experience.');
        navigate(`/restaurant/${formData.restaurantId}`);
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('❌ Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRatingChange = (newRating) => {
    setFormData(prev => ({ ...prev, rating: newRating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }));
    }
  };

  const handleRestaurantSelect = (selectedRestaurant) => {
    setFormData(prev => ({
      ...prev,
      restaurantId: selectedRestaurant.id,
      restaurantName: selectedRestaurant.name
    }));
    setShowRestaurantModal(false);
    if (errors.restaurantId) {
      setErrors(prev => ({ ...prev, restaurantId: '' }));
    }
  };

  const getPriceRangeColor = (priceRange) => {
    if (priceRange.includes('M100') || priceRange.includes('M120') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M180') || priceRange.includes('M200')) return 'warning';
    if (priceRange.includes('M250') || priceRange.includes('M300')) return 'danger';
    return 'secondary';
  };

  const getCuisineIcon = (cuisine) => {
    const icons = {
      'Basotho': '🏔️',
      'Italian': '🍝',
      'Indian': '🌶️',
      'Japanese': '🍣',
      'Default': '🍽️'
    };
    return icons[cuisine] || icons['Default'];
  };

  const getSelectedRestaurant = () => {
    return mockRestaurants.find(r => r.id === parseInt(formData.restaurantId));
  };

  return (
    <>
      <Card className="form-restaurant shadow-lg ultimate-glow">
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <h2 className="glow-text">
              {mode === 'edit' ? '✏️ Edit Your Review' : '✍️ Write Lesotho Restaurant Review'}
            </h2>
            <p className="text-delicious">
              {mode === 'edit' 
                ? 'Update your dining experience in Lesotho' 
                : 'Share your authentic Lesotho dining experience with the community'
              }
            </p>
            <Badge bg="primary" className="fs-6 p-2">
              🏔️ Lesotho Food Guide
            </Badge>
          </div>

          <Form onSubmit={handleSubmit}>
            {/* Restaurant Selection */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold text-white fs-5">
                🏪 Select Lesotho Restaurant *
              </Form.Label>
              
              {formData.restaurantId ? (
                <Card className="bg-dark border-success mb-2">
                  <Card.Body className="p-3">
                    <Row className="align-items-center">
                      <Col xs={2}>
                        <div className="text-center fs-3">
                          {getCuisineIcon(getSelectedRestaurant()?.cuisine)}
                        </div>
                      </Col>
                      <Col xs={8}>
                        <h6 className="text-delicious mb-1">{formData.restaurantName}</h6>
                        <div className="d-flex flex-wrap gap-2">
                          <Badge bg="success" className="small">
                            {getSelectedRestaurant()?.cuisine}
                          </Badge>
                          <Badge bg={getPriceRangeColor(getSelectedRestaurant()?.priceRange)} className="small">
                            💰 {getSelectedRestaurant()?.priceRange}
                          </Badge>
                        </div>
                        <small className="text-muted">{getSelectedRestaurant()?.address}</small>
                      </Col>
                      <Col xs={2} className="text-end">
                        <Button
                          variant="outline-warning"
                          size="sm"
                          onClick={() => setShowRestaurantModal(true)}
                        >
                          Change
                        </Button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              ) : (
                <Button
                  variant="outline-light"
                  className="w-100 p-3 btn-restaurant"
                  onClick={() => setShowRestaurantModal(true)}
                >
                  🍽️ Click to Select a Lesotho Restaurant
                </Button>
              )}
              
              {errors.restaurantId && (
                <Alert variant="danger" className="mt-2 small">
                  {errors.restaurantId}
                </Alert>
              )}
            </Form.Group>

            {/* Price Range */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold text-white fs-5">
                💰 Price Range (Maloti) *
              </Form.Label>
              <Form.Select
                value={formData.priceRange}
                onChange={(e) => setFormData(prev => ({ ...prev, priceRange: e.target.value }))}
                className="form-control-restaurant"
              >
                <option value="M100-M200">M100-M200 - Budget Friendly (Street Food/Local Eateries)</option>
                <option value="M200-M400">M200-M400 - Moderate (Casual Dining)</option>
                <option value="M400-M600">M400-M600 - Premium (Fine Casual)</option>
                <option value="M600+">M600+ - Fine Dining (Upscale Experience)</option>
              </Form.Select>
              <Form.Text className="text-muted">
                💡 Average meal cost for one person in Lesotho Maloti
              </Form.Text>
            </Form.Group>

            {/* Rating */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold text-white fs-5">
                ⭐ Your Rating *
                {formData.rating > 0 && (
                  <Badge bg="warning" text="dark" className="ms-2">
                    {formData.rating}/5 Stars
                  </Badge>
                )}
              </Form.Label>
              <div className="text-center">
                <RatingSystem 
                  onRatingChange={handleRatingChange}
                  initialRating={formData.rating}
                  size="large"
                />
                {formData.rating > 0 && (
                  <div className="text-delicious mt-2 fs-6">
                    You rated: {formData.rating}/5 - {
                      formData.rating === 5 ? "Excellent! 🌟" :
                      formData.rating === 4 ? "Very Good! 👍" :
                      formData.rating === 3 ? "Good! 🙂" :
                      formData.rating === 2 ? "Fair! 👌" :
                      "Poor! ❌"
                    }
                  </div>
                )}
              </div>
              {errors.rating && (
                <Alert variant="danger" className="mt-2 small text-center">
                  {errors.rating}
                </Alert>
              )}
            </Form.Group>

            {/* Review Comment */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold text-white fs-5">
                💬 Your Lesotho Dining Experience *
                <Badge bg="info" className="ms-2 small">
                  {formData.comment.length} characters
                </Badge>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                value={formData.comment}
                onChange={(e) => {
                  setFormData(prev => ({ ...prev, comment: e.target.value }));
                  if (errors.comment) {
                    setErrors(prev => ({ ...prev, comment: '' }));
                  }
                }}
                className="form-control-restaurant"
                placeholder="Share your authentic Lesotho dining experience...

• What traditional Basotho dishes did you try? (pap, moroho, seshebo, motoho)
• How was the service and atmosphere?
• What made this restaurant stand out in Lesotho?
• Any recommendations for other visitors?
• How does it compare to other dining experiences in Maseru?

Be detailed and honest to help other food lovers in the Mountain Kingdom!"
                isInvalid={!!errors.comment}
              />
              {errors.comment && (
                <Form.Control.Feedback type="invalid">
                  {errors.comment}
                </Form.Control.Feedback>
              )}
              <Form.Text className="text-muted">
                ✨ Tip: Mention specific dishes, service quality, ambiance, and value for money in Lesotho Maloti
              </Form.Text>
            </Form.Group>

            {/* Action Buttons */}
            <Row className="g-3">
              <Col md={6}>
                <Button
                  variant="outline-secondary"
                  onClick={onCancel || (() => navigate('/restaurants'))}
                  className="btn-restaurant w-100"
                  disabled={submitting}
                >
                  🏔️ Cancel
                </Button>
              </Col>
              <Col md={6}>
                <Button
                  type="submit"
                  className="btn-restaurant btn-primary-restaurant w-100"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      🚀 {mode === 'edit' ? 'Update Review' : 'Submit Lesotho Review'}
                    </>
                  )}
                </Button>
              </Col>
            </Row>
          </Form>

          {/* Review Guidelines */}
          <Card className="mt-4 bg-dark border-warning">
            <Card.Body>
              <h6 className="text-warning mb-3">📝 Lesotho Review Guidelines</h6>
              <ul className="text-white small mb-0">
                <li>Share authentic experiences with Basotho cuisine and local flavors</li>
                <li>Be specific about traditional dishes and ingredients</li>
                <li>Mention service quality and cultural authenticity</li>
                <li>Provide helpful insights for both locals and visitors</li>
                <li>Keep reviews respectful and constructive</li>
              </ul>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>

      {/* Restaurant Selection Modal */}
      <Modal show={showRestaurantModal} onHide={() => setShowRestaurantModal(false)} size="lg" centered>
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>🍽️ Select Lesotho Restaurant</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          <Row>
            {mockRestaurants.map(restaurant => (
              <Col md={6} key={restaurant.id} className="mb-3">
                <Card 
                  className={`h-100 restaurant-select-card ${formData.restaurantId === restaurant.id.toString() ? 'border-success' : 'border-secondary'}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleRestaurantSelect(restaurant)}
                >
                  <Card.Body className="p-3">
                    <div className="d-flex align-items-start">
                      <div className="me-3 fs-4">
                        {getCuisineIcon(restaurant.cuisine)}
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="text-delicious mb-1">{restaurant.name}</h6>
                        <div className="d-flex flex-wrap gap-1 mb-2">
                          <Badge bg="success" className="small">{restaurant.cuisine}</Badge>
                          <Badge bg={getPriceRangeColor(restaurant.priceRange)} className="small">
                            {restaurant.priceRange}
                          </Badge>
                        </div>
                        <small className="text-muted d-block">{restaurant.address}</small>
                        <div className="d-flex align-items-center mt-1">
                          <span className="text-warning small">⭐ {restaurant.rating}</span>
                          <span className="text-muted small ms-2">({restaurant.totalReviews} reviews)</span>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Modal.Body>
        <Modal.Footer className="bg-dark">
          <Button 
            variant="secondary" 
            onClick={() => setShowRestaurantModal(false)}
            className="btn-restaurant"
          >
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ReviewForm;