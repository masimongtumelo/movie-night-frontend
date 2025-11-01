import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Modal, Form, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import RatingSystem from '../components/RatingSystem';
import apiService from '../services/apiService';

function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [updatedReview, setUpdatedReview] = useState({
    rating: 0,
    comment: '',
    priceRange: 'M200-M400'
  });
  const [submitting, setSubmitting] = useState(false);
  
  const navigate = useNavigate();

  // Get current user from localStorage or auth context
  const getCurrentUser = () => {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      return JSON.parse(userData);
    }
    // If no user in localStorage, redirect to login
    navigate('/login');
    return null;
  };

  useEffect(() => {
    loadUserReviews();
  }, []);

  const loadUserReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const currentUser = getCurrentUser();
      if (!currentUser) return;

      // Get user reviews from backend
      const userReviews = await apiService.getUserReviews(currentUser.uid);
      
      // Enrich reviews with restaurant data
      const enrichedReviews = await Promise.all(
        userReviews.map(async (review) => {
          try {
            const restaurant = await apiService.getRestaurantById(review.restaurantId);
            return {
              ...review,
              restaurant: restaurant
            };
          } catch (error) {
            console.error(`Error fetching restaurant ${review.restaurantId}:`, error);
            return review;
          }
        })
      );
      
      setReviews(enrichedReviews);
    } catch (error) {
      console.error('Error loading user reviews:', error);
      setError('Failed to load your reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await apiService.deleteReview(reviewId);
        // Remove from local state
        setReviews(reviews.filter(review => review.id !== reviewId));
        alert('🗑️ Review deleted successfully!');
      } catch (error) {
        console.error('Error deleting review:', error);
        alert('❌ Failed to delete review. Please try again.');
      }
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setUpdatedReview({
      rating: review.rating,
      comment: review.comment,
      priceRange: review.priceRange
    });
    setShowEditModal(true);
  };

  const handleUpdateReview = async (e) => {
    e.preventDefault();
    if (updatedReview.rating === 0) {
      alert('Please select a rating');
      return;
    }

    setSubmitting(true);

    try {
      const reviewData = {
        rating: updatedReview.rating,
        comment: updatedReview.comment,
        priceRange: updatedReview.priceRange,
        restaurantId: editingReview.restaurantId
      };

      // Update review in backend
      const updatedReviewData = await apiService.updateReview(editingReview.id, reviewData);
      
      // Update local state
      const updatedReviews = reviews.map(review => 
        review.id === editingReview.id 
          ? { 
              ...review, 
              ...updatedReviewData,
              date: new Date().toISOString().split('T')[0] // Update date
            }
          : review
      );

      setReviews(updatedReviews);
      setShowEditModal(false);
      setEditingReview(null);
      alert('✏️ Review updated successfully!');
    } catch (error) {
      console.error('Error updating review:', error);
      alert('❌ Failed to update review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const getPriceRangeColor = (priceRange) => {
    if (priceRange?.includes('M100') || priceRange?.includes('M150')) return 'success';
    if (priceRange?.includes('M200') || priceRange?.includes('M250')) return 'warning';
    if (priceRange?.includes('M400') || priceRange?.includes('M600')) return 'danger';
    return 'secondary';
  };

  const formatPriceRange = (priceRange) => {
    if (!priceRange) return '💰 Price not specified';
    return `💰 ${priceRange} Maloti`;
  };

  const getRatingDescription = (rating) => {
    switch(rating) {
      case 1: return '⭐ Poor';
      case 2: return '⭐⭐ Fair';
      case 3: return '⭐⭐⭐ Good';
      case 4: return '⭐⭐⭐⭐ Very Good';
      case 5: return '⭐⭐⭐⭐⭐ Excellent';
      default: return 'No rating';
    }
  };

  return (
    <div style={{ 
      paddingTop: '80px', 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)' 
    }}>
      <Container>
        <Row>
          <Col>
            <div className="text-center mb-5">
              <h1 className="glow-text">⭐ My Reviews</h1>
              <p className="text-delicious">Manage and view all your restaurant reviews</p>
              
              {reviews.length > 0 && (
                <div className="mt-3">
                  <Badge bg="primary" className="fs-6 p-2 me-2">
                    📍 {reviews.length} Restaurants Reviewed
                  </Badge>
                  <Badge bg="success" className="fs-6 p-2">
                    ⭐ Average Rating: {reviews.length > 0 ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1) : '0'}
                  </Badge>
                </div>
              )}
            </div>

            {error && (
              <Alert variant="warning" className="mb-4">
                <strong>⚠️ Error:</strong> {error}
              </Alert>
            )}

            {loading ? (
              <div className="text-center py-5">
                <div className="loading-spinner"></div>
                <p className="text-white mt-3">🍽️ Loading your reviews...</p>
              </div>
            ) : reviews.length > 0 ? (
              <Row>
                <Col lg={10} className="mx-auto">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="glow-text">📋 My Dining Experiences</h3>
                    <Badge bg="primary" className="fs-6">
                      {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
                    </Badge>
                  </div>
                  
                  {reviews.map(review => (
                    <div key={review.id} className="mb-4">
                      <Card className="form-restaurant shadow-lg">
                        <Card.Body className="p-4">
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                              <h4 className="glow-text mb-2">
                                <Link 
                                  to={`/restaurant/${review.restaurantId}`}
                                  className="text-decoration-none text-white"
                                >
                                  {review.restaurantName || review.restaurant?.name}
                                </Link>
                              </h4>
                              <div className="d-flex align-items-center gap-3 mb-2">
                                <Badge bg="success" className="fs-6">
                                  🍽️ {review.restaurant?.cuisine || 'Cuisine'}
                                </Badge>
                                <Badge bg={getPriceRangeColor(review.priceRange)} className="fs-6">
                                  {formatPriceRange(review.priceRange)}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-end">
                              <div className="rating-system mb-2">
                                <RatingSystem 
                                  initialRating={review.rating} 
                                  readOnly={true}
                                  size="medium"
                                />
                                <div className="rating-text mt-1">
                                  <strong>{getRatingDescription(review.rating)}</strong>
                                </div>
                              </div>
                              <small className="text-muted">Reviewed on {review.date}</small>
                            </div>
                          </div>

                          <div className="review-content mb-3">
                            <h6 className="text-delicious mb-2">📝 Your Review:</h6>
                            <p className="text-white fs-6">{review.comment}</p>
                          </div>

                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <small className="text-muted">
                                📍 {review.restaurant?.address || 'Address not specified'}
                              </small>
                            </div>
                            <div className="d-flex gap-2">
                              <Button 
                                size="sm"
                                className="btn-restaurant btn-primary-restaurant"
                                onClick={() => handleEditReview(review)}
                              >
                                ✏️ Edit
                              </Button>
                              <Button 
                                size="sm"
                                className="btn-restaurant btn-danger-restaurant"
                                onClick={() => handleDeleteReview(review.id)}
                              >
                                🗑️ Delete
                              </Button>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    </div>
                  ))}
                </Col>
              </Row>
            ) : (
              <Card className="form-restaurant text-center py-5 shadow-lg">
                <Card.Body>
                  <div className="display-4 mb-3">📝</div>
                  <h4 className="glow-text">No Reviews Yet</h4>
                  <p className="text-muted mb-4">
                    You haven't written any reviews yet. Start sharing your dining experiences!
                  </p>
                  <div className="d-flex justify-content-center gap-3">
                    <Link to="/restaurants">
                      <Button className="btn-restaurant btn-primary-restaurant">
                        🍽️ Explore Restaurants
                      </Button>
                    </Link>
                    <Button 
                      className="btn-restaurant btn-secondary-restaurant"
                      onClick={() => navigate('/add-review')}
                    >
                      ✍️ Write First Review
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>

      {/* Edit Review Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>✏️ Edit Your Review</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark">
          {editingReview && (
            <Form onSubmit={handleUpdateReview}>
              <div className="text-center mb-3">
                <h5 className="text-delicious">{editingReview.restaurantName || editingReview.restaurant?.name}</h5>
                <p className="text-muted">{editingReview.restaurant?.address || 'Address'}</p>
              </div>

              <Form.Group className="mb-4">
                <Form.Label className="text-white fw-bold">⭐ Your Rating</Form.Label>
                <div className="text-center">
                  <RatingSystem 
                    onRatingChange={(rating) => setUpdatedReview({...updatedReview, rating})}
                    initialRating={updatedReview.rating}
                    size="large"
                  />
                  {updatedReview.rating > 0 && (
                    <div className="text-delicious mt-2">
                      <strong>You rated: {updatedReview.rating}/5 stars - {getRatingDescription(updatedReview.rating)}</strong>
                    </div>
                  )}
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="text-white fw-bold">💰 Price Range</Form.Label>
                <Form.Select
                  value={updatedReview.priceRange}
                  onChange={(e) => setUpdatedReview({...updatedReview, priceRange: e.target.value})}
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
                  value={updatedReview.comment}
                  onChange={(e) => setUpdatedReview({...updatedReview, comment: e.target.value})}
                  className="form-control-restaurant"
                  placeholder="Share your dining experience... What dishes did you try? How was the service? What did you like or dislike?"
                  required
                />
                <Form.Text className="text-muted">
                  Your detailed review helps other food lovers make better choices.
                </Form.Text>
              </Form.Group>

              <div className="d-flex gap-2">
                <Button 
                  type="submit" 
                  className="btn-restaurant btn-primary-restaurant flex-fill"
                  disabled={updatedReview.rating === 0 || submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Updating...
                    </>
                  ) : (
                    '💾 Update Review'
                  )}
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={() => setShowEditModal(false)}
                  className="btn-restaurant"
                  disabled={submitting}
                >
                  Cancel
                </Button>
              </div>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default MyReviews;