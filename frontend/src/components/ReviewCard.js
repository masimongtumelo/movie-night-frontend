import React, { useState } from 'react';
import { Card, Button, Badge, Modal, Form, Row, Col } from 'react-bootstrap';
import RatingSystem from './RatingSystem';

function ReviewCard({ review, onEdit, onDelete, currentUserId, showRestaurantInfo = false, restaurant }) {
  const isOwner = currentUserId === review.userId;
  const [showEditModal, setShowEditModal] = useState(false);
  const [editedReview, setEditedReview] = useState({
    rating: review.rating,
    comment: review.comment,
    priceRange: review.priceRange
  });

  const getPriceRangeColor = (priceRange) => {
    if (priceRange.includes('M100') || priceRange.includes('M120') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M180') || priceRange.includes('M200')) return 'warning';
    if (priceRange.includes('M250') || priceRange.includes('M300')) return 'danger';
    if (priceRange.includes('M400') || priceRange.includes('M600+')) return 'dark';
    return 'secondary';
  };

  const formatPriceRange = (priceRange) => {
    const ranges = {
      'M100-M200': 'Budget Friendly',
      'M200-M400': 'Moderate',
      'M400-M600': 'Premium',
      'M600+': 'Fine Dining'
    };
    return `💰 ${priceRange} - ${ranges[priceRange] || 'Moderate'}`;
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const handleEditClick = () => {
    setEditedReview({
      rating: review.rating,
      comment: review.comment,
      priceRange: review.priceRange
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    if (onEdit) {
      onEdit({
        ...review,
        ...editedReview,
        date: new Date().toISOString().split('T')[0] // Update date
      });
    }
    setShowEditModal(false);
  };

  const handleRatingChange = (newRating) => {
    setEditedReview(prev => ({ ...prev, rating: newRating }));
  };

  const handlePriceRangeChange = (e) => {
    setEditedReview(prev => ({ ...prev, priceRange: e.target.value }));
  };

  const handleCommentChange = (e) => {
    setEditedReview(prev => ({ ...prev, comment: e.target.value }));
  };

  const getCuisineIcon = (cuisine) => {
    const icons = {
      'Basotho': '🏔️',
      'Italian': '🍝',
      'Indian': '🌶️',
      'Japanese': '🍣',
      'Chinese': '🥡',
      'Mexican': '🌮',
      'American': '🍔',
      'French': '🥐',
      'Default': '🍽️'
    };
    return icons[cuisine] || icons['Default'];
  };

  return (
    <>
      <Card className="form-restaurant mb-4 shadow-sm border-0">
        <Card.Body className="p-4">
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div className="flex-grow-1">
              <div className="d-flex align-items-center mb-2">
                <div 
                  className="user-avatar bg-primary rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{ 
                    width: '45px', 
                    height: '45px', 
                    background: 'var(--gradient-primary) !important',
                    fontSize: '1.2rem'
                  }}
                >
                  {review.userName?.charAt(0) || '👤'}
                </div>
                <div>
                  <h6 className="glow-text mb-1 fs-6">{review.userName || '🍽️ Lesotho Foodie'}</h6>
                  <small className="text-muted">
                    📅 {new Date(review.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })} • {getTimeAgo(review.date)}
                  </small>
                </div>
              </div>
            </div>
            
            {isOwner && (
              <div className="d-flex gap-2">
                <Button
                  variant="outline-primary"
                  size="sm"
                  className="btn-restaurant"
                  onClick={handleEditClick}
                >
                  ✏️ Edit
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="btn-restaurant"
                  onClick={onDelete}
                >
                  🗑️ Delete
                </Button>
              </div>
            )}
          </div>

          {/* Restaurant Info (if provided) */}
          {showRestaurantInfo && restaurant && (
            <Card className="bg-dark border-secondary mb-3">
              <Card.Body className="p-3">
                <Row className="align-items-center">
                  <Col xs={2}>
                    <div className="text-center fs-4">
                      {getCuisineIcon(restaurant.cuisine)}
                    </div>
                  </Col>
                  <Col xs={10}>
                    <h6 className="text-delicious mb-1">{restaurant.name}</h6>
                    <div className="d-flex flex-wrap gap-2">
                      <Badge bg="success" className="small">
                        {restaurant.cuisine}
                      </Badge>
                      <Badge bg="secondary" className="small">
                        📍 {restaurant.address.split(',')[0]}
                      </Badge>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}

          {/* Rating and Price Range */}
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <div className="d-flex align-items-center">
              <RatingSystem 
                initialRating={review.rating} 
                readOnly={true}
                size="medium"
                showValue={true}
              />
            </div>
            <Badge 
              bg={getPriceRangeColor(review.priceRange)} 
              className="fs-6 p-2"
            >
              {formatPriceRange(review.priceRange)}
            </Badge>
          </div>

          {/* Review Comment */}
          <Card.Text className="text-white fs-6 lh-base mb-3" style={{ lineHeight: '1.6' }}>
            {review.comment}
          </Card.Text>

          {/* Review Features/Tags */}
          <div className="d-flex flex-wrap gap-2">
            {review.comment?.toLowerCase().includes('pap') && (
              <Badge bg="outline-warning" text="dark" className="p-2">
                🌽 Pap
              </Badge>
            )}
            {review.comment?.toLowerCase().includes('moroho') && (
              <Badge bg="outline-success" text="dark" className="p-2">
                🥬 Moroho
              </Badge>
            )}
            {review.comment?.toLowerCase().includes('seshebo') && (
              <Badge bg="outline-danger" text="dark" className="p-2">
                🍖 Seshebo
              </Badge>
            )}
            {review.comment?.toLowerCase().includes('motoho') && (
              <Badge bg="outline-info" text="dark" className="p-2">
                🍲 Motoho
              </Badge>
            )}
            {(review.rating >= 4.5) && (
              <Badge bg="outline-primary" text="dark" className="p-2">
                🌟 Highly Recommended
              </Badge>
            )}
          </div>

          {/* Interaction Buttons */}
          <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top border-secondary">
            <div className="d-flex gap-2">
              <Button variant="outline-light" size="sm" className="btn-restaurant">
                👍 Helpful ({Math.floor(Math.random() * 10)})
              </Button>
              <Button variant="outline-light" size="sm" className="btn-restaurant">
                💬 Reply
              </Button>
            </div>
            <small className="text-muted">
              🇱🇸 Lesotho Food Guide
            </small>
          </div>
        </Card.Body>
      </Card>

      {/* Edit Review Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered size="lg">
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>✏️ Edit Your Review</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark">
          {showRestaurantInfo && restaurant && (
            <Card className="bg-secondary mb-4">
              <Card.Body className="p-3">
                <h6 className="text-delicious mb-2">{restaurant.name}</h6>
                <div className="d-flex align-items-center gap-2">
                  <Badge bg="success">{restaurant.cuisine}</Badge>
                  <small className="text-white">{restaurant.address}</small>
                </div>
              </Card.Body>
            </Card>
          )}

          <Form>
            <Form.Group className="mb-4">
              <Form.Label className="text-white fw-bold">⭐ Your Rating</Form.Label>
              <div className="text-center">
                <RatingSystem 
                  onRatingChange={handleRatingChange}
                  initialRating={editedReview.rating}
                  size="large"
                />
                {editedReview.rating > 0 && (
                  <div className="text-delicious mt-2">
                    You rated: {editedReview.rating}/5 stars
                  </div>
                )}
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="text-white fw-bold">💰 Price Range (Maloti)</Form.Label>
              <Form.Select
                value={editedReview.priceRange}
                onChange={handlePriceRangeChange}
                className="form-control-restaurant"
              >
                <option value="M100-M200">M100-M200 - Budget Friendly</option>
                <option value="M200-M400">M200-M400 - Moderate</option>
                <option value="M400-M600">M400-M600 - Premium</option>
                <option value="M600+">M600+ - Fine Dining</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="text-white fw-bold">💬 Your Review</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                value={editedReview.comment}
                onChange={handleCommentChange}
                className="form-control-restaurant"
                placeholder="Share your Lesotho dining experience..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="bg-dark">
          <Button 
            variant="secondary" 
            onClick={() => setShowEditModal(false)}
            className="btn-restaurant"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSaveEdit}
            className="btn-restaurant btn-primary-restaurant"
          >
            💾 Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ReviewCard;