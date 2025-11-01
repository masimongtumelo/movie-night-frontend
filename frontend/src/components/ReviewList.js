import React, { useState } from 'react';
import { Card, Row, Col, Badge, Button, Modal, Form, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import RatingSystem from './RatingSystem';

const ReviewList = ({ 
  reviews, 
  onEdit, 
  onDelete, 
  showActions = false, 
  currentUserId = null,
  showRestaurantInfo = true 
}) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [filter, setFilter] = useState('all'); // all, basotho, high-rated, recent

  // Mock user for demo
  const currentUser = { 
    uid: "demo-user", 
    displayName: "Maseru Foodie",
    userName: "🍽️ Lesotho Explorer"
  };

  const getPriceRangeColor = (priceRange) => {
    if (priceRange?.includes('M100') || priceRange?.includes('M120') || priceRange?.includes('M150')) return 'success';
    if (priceRange?.includes('M180') || priceRange?.includes('M200')) return 'warning';
    if (priceRange?.includes('M250') || priceRange?.includes('M300')) return 'danger';
    if (priceRange?.includes('M400') || priceRange?.includes('M600+')) return 'dark';
    return 'secondary';
  };

  const formatPriceRange = (priceRange) => {
    if (!priceRange) return '💰 Price not specified';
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

  const handleEditClick = (review) => {
    setEditingReview(review);
    setShowEditModal(true);
  };

  const handleSaveEdit = (updatedReview) => {
    if (onEdit) {
      onEdit(updatedReview);
    }
    setShowEditModal(false);
    setEditingReview(null);
  };

  const handleDeleteClick = (reviewId) => {
    if (window.confirm('🇱🇸 Are you sure you want to delete this Lesotho restaurant review?')) {
      if (onDelete) {
        onDelete(reviewId);
      }
    }
  };

  const filteredReviews = reviews.filter(review => {
    switch (filter) {
      case 'basotho':
        return review.restaurant?.cuisine === 'Basotho' || review.comment?.toLowerCase().includes('basotho');
      case 'high-rated':
        return review.rating >= 4;
      case 'recent':
        const reviewDate = new Date(review.date);
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        return reviewDate >= sevenDaysAgo;
      default:
        return true;
    }
  });

  const getReviewTags = (review) => {
    const tags = [];
    const comment = review.comment?.toLowerCase() || '';
    
    if (comment.includes('pap')) tags.push({ text: '🌽 Pap', bg: 'outline-warning' });
    if (comment.includes('moroho')) tags.push({ text: '🥬 Moroho', bg: 'outline-success' });
    if (comment.includes('seshebo')) tags.push({ text: '🍖 Seshebo', bg: 'outline-danger' });
    if (comment.includes('motoho')) tags.push({ text: '🍲 Motoho', bg: 'outline-info' });
    if (review.rating >= 4.5) tags.push({ text: '🌟 Highly Recommended', bg: 'outline-primary' });
    if (review.restaurant?.cuisine === 'Basotho') tags.push({ text: '🏔️ Traditional', bg: 'outline-success' });
    
    return tags;
  };

  if (reviews.length === 0) {
    return (
      <Card className="form-restaurant text-center p-5 ultimate-glow">
        <Card.Body>
          <div className="display-4 mb-3">🏔️</div>
          <h4 className="glow-text">No Reviews Yet</h4>
          <p className="text-muted mb-4">
            Be the first to share your Lesotho dining experience!
            Help others discover amazing restaurants across the Mountain Kingdom.
          </p>
          <Link to="/add-review">
            <Button className="btn-restaurant btn-primary-restaurant">
              ✍️ Write First Review
            </Button>
          </Link>
        </Card.Body>
      </Card>
    );
  }

  return (
    <>
      {/* Filter Controls */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="glow-text mb-0">
            🇱🇸 Restaurant Reviews 
            <Badge bg="primary" className="ms-2">
              {filteredReviews.length}
            </Badge>
          </h4>
          <small className="text-muted">
            Authentic dining experiences from across Lesotho
          </small>
        </div>
        
        <div className="d-flex gap-2">
          <select 
            className="form-select form-control-restaurant"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ width: 'auto' }}
          >
            <option value="all">🍽️ All Reviews</option>
            <option value="basotho">🏔️ Basotho Cuisine</option>
            <option value="high-rated">⭐ Highly Rated (4+)</option>
            <option value="recent">🕒 Recent (Last 7 days)</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <Row className="g-4">
        {filteredReviews.map((review) => {
          const isOwner = currentUserId ? currentUserId === review.userId : false;
          const tags = getReviewTags(review);
          
          return (
            <Col key={review.id} xs={12}>
              <Card className="form-restaurant mb-4 shadow-sm border-0 ultimate-glow">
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
                            background: 'var(--gradient-primary)',
                            fontSize: '1.2rem'
                          }}
                        >
                          {review.userName?.charAt(0) || '👤'}
                        </div>
                        <div>
                          <h6 className="glow-text mb-1 fs-6">
                            {review.userName || '🍽️ Lesotho Foodie'}
                          </h6>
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
                    
                    {showActions && isOwner && (
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="btn-restaurant"
                          onClick={() => handleEditClick(review)}
                        >
                          ✏️ Edit
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="btn-restaurant"
                          onClick={() => handleDeleteClick(review.id)}
                        >
                          🗑️ Delete
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Restaurant Info */}
                  {showRestaurantInfo && review.restaurant && (
                    <Card className="bg-dark border-secondary mb-3">
                      <Card.Body className="p-3">
                        <Row className="align-items-center">
                          <Col xs={2}>
                            <div className="text-center fs-4">
                              {getCuisineIcon(review.restaurant.cuisine)}
                            </div>
                          </Col>
                          <Col xs={8}>
                            <Link 
                              to={`/restaurant/${review.restaurant.id}`}
                              className="text-decoration-none"
                            >
                              <h6 className="text-delicious mb-1 hover-underline">
                                {review.restaurant.name}
                              </h6>
                            </Link>
                            <div className="d-flex flex-wrap gap-2">
                              <Badge bg="success" className="small">
                                {review.restaurant.cuisine}
                              </Badge>
                              <Badge bg="secondary" className="small">
                                📍 {review.restaurant.address?.split(',')[0]}
                              </Badge>
                            </div>
                          </Col>
                          <Col xs={2} className="text-end">
                            <Badge bg={getPriceRangeColor(review.restaurant.priceRange)}>
                              {review.restaurant.priceRange}
                            </Badge>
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

                  {/* Review Tags */}
                  {tags.length > 0 && (
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {tags.map((tag, index) => (
                        <Badge 
                          key={index}
                          bg={tag.bg} 
                          text="dark" 
                          className="p-2"
                        >
                          {tag.text}
                        </Badge>
                      ))}
                    </div>
                  )}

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
            </Col>
          );
        })}
      </Row>

      {/* Edit Review Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered size="lg">
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>✏️ Edit Your Review</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark">
          {editingReview && (
            <Form>
              <Form.Group className="mb-4">
                <Form.Label className="text-white fw-bold">⭐ Your Rating</Form.Label>
                <div className="text-center">
                  <RatingSystem 
                    onRatingChange={(rating) => setEditingReview(prev => ({ ...prev, rating }))}
                    initialRating={editingReview.rating}
                    size="large"
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="text-white fw-bold">💰 Price Range (Maloti)</Form.Label>
                <Form.Select
                  value={editingReview.priceRange}
                  onChange={(e) => setEditingReview(prev => ({ ...prev, priceRange: e.target.value }))}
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
                  value={editingReview.comment}
                  onChange={(e) => setEditingReview(prev => ({ ...prev, comment: e.target.value }))}
                  className="form-control-restaurant"
                  placeholder="Share your Lesotho dining experience..."
                />
              </Form.Group>
            </Form>
          )}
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
            onClick={() => handleSaveEdit(editingReview)}
            className="btn-restaurant btn-primary-restaurant"
          >
            💾 Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ReviewList;