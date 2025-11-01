import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Alert, Form, Modal } from 'react-bootstrap';
import RatingSystem from '../components/RatingSystem';
import ReviewCard from '../components/ReviewCard';
import apiService from '../services/apiService';
import { restaurantsAPI, reviewsAPI } from '../services/apiService';

function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 0,
    comment: '',
    priceRange: 'M200-M400'
  });

  // Mock user for demo
  const currentUser = { 
    uid: "demo-user", 
    displayName: "Maseru Foodie",
    userName: "🍽️ Lesotho Explorer"
  };

  useEffect(() => {
    loadRestaurantData();
  }, [id]);

  const loadRestaurantData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [restaurantData, reviewsData] = await Promise.all([
        restaurantService.getRestaurantById(id),
        reviewService.getReviewsByRestaurant(id)
      ]);
      
      setRestaurant(restaurantData);
      setReviews(reviewsData);
    } catch (error) {
      console.error('Error loading restaurant data:', error);
      setError('Failed to load restaurant data. Please try again.');
      // Fallback to mock data for demo
      loadMockData();
    } finally {
      setLoading(false);
    }
  };

  // Fallback to mock data if backend fails
  const loadMockData = () => {
    const mockRestaurants = {
      1: {
        id: 1,
        name: "🍝 Roma Italian Maseru",
        cuisine: "Italian",
        rating: 4.5,
        totalReviews: 127,
        priceRange: "M150-M300",
        address: "123 Pioneer Road, Maseru Central",
        phone: "+266 2234 5678",
        hours: "Mon-Sun: 11:00 AM - 10:00 PM",
        description: "Authentic Italian cuisine with homemade pasta and wood-fired pizzas. Popular among expats and locals in Maseru.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop",
        features: ["🍷 South African Wines", "🍕 Wood-Fired Pizza", "🌿 Outdoor Seating", "👨‍👩‍👧‍👦 Family Friendly"]
      }
      // ... include other mock restaurants if needed
    };
    
    const mockReviews = {
      1: [
        {
          id: 1,
          userId: "user1",
          userName: "🍕 Thabo M.",
          rating: 5,
          comment: "The best carbonara I've had in Maseru! Authentic Italian flavors that remind me of my trip to Rome.",
          date: "2024-01-15",
          priceRange: "M150-M300"
        }
      ]
    };

    const restaurantData = mockRestaurants[id] || mockRestaurants[1];
    const reviewData = mockReviews[id] || mockReviews[1] || [];
    
    setRestaurant(restaurantData);
    setReviews(reviewData);
  };

  const handleAddReview = () => {
    setShowReviewModal(true);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (newReview.rating === 0) {
      alert('Please select a rating');
      return;
    }

    setSubmitting(true);

    try {
      const reviewData = {
        restaurantId: id,
        rating: newReview.rating,
        comment: newReview.comment,
        priceRange: newReview.priceRange,
        userId: currentUser.uid,
        userName: currentUser.userName
      };

      await reviewService.addReview(reviewData);
      
      // Reload data to show the new review and updated rating
      await loadRestaurantData();
      
      setNewReview({ rating: 0, comment: '', priceRange: 'M200-M400' });
      setShowReviewModal(false);
      alert('🎉 Review added successfully!');
    } catch (error) {
      console.error('Error adding review:', error);
      alert('❌ Failed to add review. Please try again.');
      
      // Fallback: Add review locally for demo
      const localReview = {
        id: Date.now(),
        userId: currentUser.uid,
        userName: currentUser.userName,
        rating: newReview.rating,
        comment: newReview.comment,
        date: new Date().toISOString().split('T')[0],
        priceRange: newReview.priceRange
      };

      setReviews([localReview, ...reviews]);
      
      // Update restaurant rating locally
      if (restaurant) {
        const newTotalReviews = reviews.length + 1;
        const newAverageRating = ((restaurant.rating * reviews.length) + newReview.rating) / newTotalReviews;
        
        setRestaurant({
          ...restaurant,
          rating: parseFloat(newAverageRating.toFixed(1)),
          totalReviews: newTotalReviews
        });
      }
      
      setNewReview({ rating: 0, comment: '', priceRange: 'M200-M400' });
      setShowReviewModal(false);
      alert('🎉 Review added successfully! (Local demo)');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewService.deleteReview(reviewId);
        await loadRestaurantData();
        alert('🗑️ Review deleted successfully!');
      } catch (error) {
        console.error('Error deleting review:', error);
        alert('❌ Failed to delete review. Please try again.');
        
        // Fallback: Delete locally for demo
        const updatedReviews = reviews.filter(review => review.id !== reviewId);
        setReviews(updatedReviews);
        
        // Recalculate average rating locally
        if (restaurant && updatedReviews.length > 0) {
          const newAverage = updatedReviews.reduce((sum, review) => sum + review.rating, 0) / updatedReviews.length;
          setRestaurant({
            ...restaurant,
            rating: parseFloat(newAverage.toFixed(1)),
            totalReviews: updatedReviews.length
          });
        } else if (restaurant) {
          setRestaurant({
            ...restaurant,
            rating: 0,
            totalReviews: 0
          });
        }
        
        alert('🗑️ Review deleted successfully! (Local demo)');
      }
    }
  };

  const handleEditReview = async (review) => {
    try {
      const updatedReview = {
        rating: review.rating,
        comment: review.comment,
        priceRange: review.priceRange,
        restaurantId: id
      };

      await reviewService.updateReview(review.id, updatedReview);
      await loadRestaurantData();
      alert('✏️ Review updated successfully!');
    } catch (error) {
      console.error('Error updating review:', error);
      alert('❌ Failed to update review. Please try again.');
    }
  };

  const getPriceRangeColor = (priceRange) => {
    if (priceRange.includes('M120') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M180') || priceRange.includes('M200')) return 'warning';
    if (priceRange.includes('M250') || priceRange.includes('M300')) return 'danger';
    return 'secondary';
  };

  const formatPriceRange = (priceRange) => {
    return `💰 ${priceRange} Maloti`;
  };

  if (loading) {
    return (
      <div style={{ paddingTop: '100px' }}>
        <Container className="text-center py-5">
          <div className="loading-spinner"></div>
          <p className="text-white mt-3">🍽️ Loading restaurant details...</p>
        </Container>
      </div>
    );
  }

  if (error && !restaurant) {
    return (
      <div style={{ paddingTop: '100px' }}>
        <Container>
          <Alert variant="danger" className="text-center">
            <h4>❌ {error}</h4>
            <p>We couldn't load the restaurant data. Please make sure the backend server is running.</p>
            <Button 
              variant="primary" 
              onClick={() => navigate('/restaurants')}
              className="btn-restaurant btn-primary-restaurant me-2"
            >
              🏔️ Browse Restaurants
            </Button>
            <Button 
              variant="secondary" 
              onClick={loadRestaurantData}
              className="btn-restaurant"
            >
              🔄 Try Again
            </Button>
          </Alert>
        </Container>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div style={{ paddingTop: '100px' }}>
        <Container>
          <Alert variant="danger" className="text-center">
            <h4>❌ Restaurant Not Found</h4>
            <p>We couldn't find the restaurant you're looking for in Lesotho.</p>
            <Button 
              variant="primary" 
              onClick={() => navigate('/restaurants')}
              className="btn-restaurant btn-primary-restaurant"
            >
              🏔️ Browse Lesotho Restaurants
            </Button>
          </Alert>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)' }}>
      <Container>
        {error && (
          <Alert variant="warning" className="mb-4">
            <strong>⚠️ Demo Mode:</strong> {error} Using local data for demonstration.
          </Alert>
        )}

        {/* Restaurant Header */}
        <Row className="mb-5">
          <Col lg={6}>
            <div className="position-relative">
              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="img-fluid rounded shadow-lg w-100"
                style={{ height: '400px', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/600x400/ff6b35/ffffff?text=${encodeURIComponent(restaurant.name)}`;
                }}
              />
              <div className="position-absolute top-0 end-0 m-3">
                <Badge 
                  bg="primary" 
                  className="fs-6 p-2"
                  style={{ background: 'var(--gradient-primary)' }}
                >
                  ⭐ {restaurant.rating} ({restaurant.totalReviews} reviews)
                </Badge>
              </div>
            </div>
          </Col>
          
          <Col lg={6}>
            <Card className="form-restaurant h-100 shadow-lg">
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h1 className="glow-text mb-2">{restaurant.name}</h1>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <Badge bg="success" className="fs-6">
                        🍽️ {restaurant.cuisine}
                      </Badge>
                      <Badge bg={getPriceRangeColor(restaurant.priceRange)} className="fs-6">
                        {formatPriceRange(restaurant.priceRange)}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="rating-system mb-4">
                  <RatingSystem 
                    initialRating={restaurant.rating} 
                    readOnly={true}
                    size="large"
                  />
                  <span className="rating-text ms-2">
                    ({restaurant.totalReviews} Lesotho reviews)
                  </span>
                </div>

                <p className="text-white fs-5 mb-4">{restaurant.description}</p>

                {/* Restaurant Features */}
                <div className="mb-4">
                  <h5 className="text-delicious mb-3">✨ Features & Amenities</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {(restaurant.features || []).map((feature, index) => (
                      <Badge 
                        key={index}
                        bg="outline-light" 
                        text="dark"
                        className="p-2"
                        style={{ background: 'rgba(255, 255, 255, 0.1)' }}
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="row text-white">
                  <div className="col-md-6 mb-3">
                    <h6 className="text-delicious">📍 Address</h6>
                    <p className="mb-0">{restaurant.address}</p>
                    <small className="text-muted">Lesotho</small>
                  </div>
                  <div className="col-md-6 mb-3">
                    <h6 className="text-delicious">📞 Phone</h6>
                    <p className="mb-0">{restaurant.phone}</p>
                    <small className="text-muted">Lesotho Number</small>
                  </div>
                  <div className="col-12">
                    <h6 className="text-delicious">🕒 Opening Hours</h6>
                    <p className="mb-0">{restaurant.hours}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <Button 
                    className="btn-restaurant btn-primary-restaurant me-3"
                    onClick={handleAddReview}
                  >
                    ✍️ Write Review
                  </Button>
                  <Button 
                    className="btn-restaurant btn-secondary-restaurant"
                    onClick={() => navigate('/restaurants')}
                  >
                    🏔️ Browse More
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Reviews Section */}
        <Row>
          <Col lg={8} className="mx-auto">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="glow-text">💬 Customer Reviews from Lesotho</h2>
              <Badge bg="primary" className="fs-6">
                {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
              </Badge>
            </div>

            {reviews.length > 0 ? (
              reviews.map(review => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  onEdit={() => handleEditReview(review)}
                  onDelete={() => handleDeleteReview(review.id)}
                  currentUserId={currentUser.uid}
                />
              ))
            ) : (
              <Card className="form-restaurant text-center py-5">
                <Card.Body>
                  <div className="display-4 mb-3">🍽️</div>
                  <h4 className="glow-text">No Reviews Yet</h4>
                  <p className="text-muted mb-4">Be the first to share your Lesotho dining experience!</p>
                  <Button 
                    className="btn-restaurant btn-primary-restaurant"
                    onClick={handleAddReview}
                  >
                    ✍️ Write First Review
                  </Button>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>

      {/* Add Review Modal */}
      <Modal show={showReviewModal} onHide={() => setShowReviewModal(false)} centered>
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>✍️ Write Your Review</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark">
          <Form onSubmit={handleSubmitReview}>
            <Form.Group className="mb-4">
              <Form.Label className="text-white fw-bold">⭐ Your Rating</Form.Label>
              <div className="text-center">
                <RatingSystem 
                  onRatingChange={(rating) => setNewReview({...newReview, rating})}
                  initialRating={newReview.rating}
                  size="large"
                />
                {newReview.rating > 0 && (
                  <div className="text-delicious mt-2">
                    You rated: {newReview.rating}/5 stars
                  </div>
                )}
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="text-white fw-bold">💰 Price Range (Maloti)</Form.Label>
              <Form.Select
                value={newReview.priceRange}
                onChange={(e) => setNewReview({...newReview, priceRange: e.target.value})}
                className="form-control-restaurant"
              >
                <option value="M100-M200">M100-M200 - Budget Friendly</option>
                <option value="M200-M400">M200-M400 - Moderate</option>
                <option value="M400-M600">M400-M600 - Premium</option>
                <option value="M600+">M600+ - Fine Dining</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="text-white fw-bold">💬 Your Dining Experience</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                className="form-control-restaurant"
                placeholder="Share your Lesotho dining experience... What traditional dishes did you try? How was the service?"
                required
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button 
                type="submit" 
                className="btn-restaurant btn-primary-restaurant flex-fill"
                disabled={newReview.rating === 0 || submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Submitting...
                  </>
                ) : (
                  '🚀 Submit Review'
                )}
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => setShowReviewModal(false)}
                className="btn-restaurant"
                disabled={submitting}
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default RestaurantDetail;