import React, { useState } from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import RatingSystem from './RatingSystem';

function RestaurantCard({ restaurant, showFeatures = true, size = 'medium' }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const getPriceRangeColor = (priceRange) => {
    if (!priceRange) return 'secondary';
    if (priceRange.includes('M100') || priceRange.includes('M120') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M180') || priceRange.includes('M200')) return 'warning';
    if (priceRange.includes('M250') || priceRange.includes('M300')) return 'danger';
    if (priceRange.includes('M400') || priceRange.includes('M600+')) return 'dark';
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

  const getCardSize = () => {
    const sizes = {
      small: { height: '150px', padding: '12px' },
      medium: { height: '200px', padding: '16px' },
      large: { height: '250px', padding: '20px' }
    };
    return sizes[size] || sizes.medium;
  };

  const getFeaturedBadge = (restaurant) => {
    if (restaurant.rating >= 4.5) {
      return { text: '🌟 Top Rated', bg: 'warning', textColor: 'dark' };
    }
    if (restaurant.cuisine === 'Basotho') {
      return { text: '🏔️ Traditional', bg: 'success', textColor: 'white' };
    }
    if (restaurant.totalReviews > 150) {
      return { text: '🔥 Popular', bg: 'danger', textColor: 'white' };
    }
    return null;
  };

  const featuredBadge = getFeaturedBadge(restaurant);
  const cardSize = getCardSize();

  return (
    <Card className="form-restaurant ultimate-glow h-100 shadow-hover" 
          style={{ 
            transition: 'all 0.3s ease',
            border: '1px solid rgba(255, 107, 53, 0.1)'
          }}>
      <Link 
        to={`/restaurant/${restaurant.id}`} 
        style={{ textDecoration: 'none', color: 'inherit' }}
        className="d-block h-100"
      >
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Restaurant Image */}
          <div style={{ 
            height: cardSize.height, 
            background: 'linear-gradient(135deg, #2c2c54 0%, #40407a 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '3rem'
          }}>
            {imageError ? (
              <div className="text-center">
                <div>{getCuisineIcon(restaurant.cuisine)}</div>
                <small className="d-block mt-2">{restaurant.name}</small>
              </div>
            ) : (
              <>
                {!imageLoaded && (
                  <div className="text-center">
                    <div className="spinner-border text-light" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                )}
                <Card.Img 
                  variant="top" 
                  src={restaurant.image}
                  style={{ 
                    height: '100%', 
                    objectFit: 'cover',
                    display: imageLoaded ? 'block' : 'none'
                  }}
                  alt={restaurant.name}
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    setImageError(true);
                    setImageLoaded(true);
                  }}
                />
              </>
            )}
          </div>

          {/* Rating Badge */}
          <Badge 
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              fontSize: '0.8rem',
              padding: '5px 10px',
              background: 'var(--gradient-primary)',
              border: 'none',
              backdropFilter: 'blur(10px)'
            }}
          >
            ⭐ {restaurant.rating}
          </Badge>

          {/* Featured Badge */}
          {featuredBadge && (
            <Badge 
              bg={featuredBadge.bg}
              text={featuredBadge.textColor}
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                fontSize: '0.7rem',
                padding: '4px 8px',
                border: 'none'
              }}
            >
              {featuredBadge.text}
            </Badge>
          )}

          {/* Total Reviews Badge */}
          <Badge 
            bg="dark"
            style={{
              position: 'absolute',
              bottom: '10px',
              right: '10px',
              fontSize: '0.7rem',
              padding: '4px 8px',
              border: 'none',
              backdropFilter: 'blur(10px)',
              background: 'rgba(0, 0, 0, 0.7)'
            }}
          >
            📝 {restaurant.totalReviews || 0} reviews
          </Badge>
        </div>

        <Card.Body className="d-flex flex-column" style={{ padding: cardSize.padding }}>
          {/* Restaurant Name and Cuisine */}
          <div className="mb-2">
            <Card.Title className="glow-text mb-1" style={{ fontSize: '1.1rem', lineHeight: '1.3' }}>
              {restaurant.name}
            </Card.Title>
            <div className="d-flex align-items-center">
              <Badge bg="success" className="me-2">
                {getCuisineIcon(restaurant.cuisine)} {restaurant.cuisine}
              </Badge>
              <Badge bg={getPriceRangeColor(restaurant.priceRange)}>
                {formatPriceRange(restaurant.priceRange)}
              </Badge>
            </div>
          </div>

          {/* Rating System */}
          <div className="rating-system mb-2">
            <RatingSystem 
              initialRating={restaurant.rating} 
              readOnly={true}
              size="small"
              showValue={true}
            />
            <span className="rating-text text-muted small ms-2">
              ({restaurant.totalReviews || 0} Lesotho reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-white small flex-grow-1 mb-2" style={{ 
            lineHeight: '1.4',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {restaurant.description}
          </p>

          {/* Location */}
          <div className="mb-2">
            <small className="text-muted d-flex align-items-center">
              <span className="me-1">📍</span>
              <span style={{ 
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {restaurant.address}
              </span>
            </small>
          </div>

          {/* Features */}
          {showFeatures && restaurant.features && restaurant.features.length > 0 && (
            <div className="mt-auto">
              <div className="d-flex flex-wrap gap-1">
                {restaurant.features.slice(0, 3).map((feature, index) => (
                  <Badge 
                    key={index}
                    bg="outline-light" 
                    text="dark"
                    className="small p-1"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.1)',
                      fontSize: '0.65rem'
                    }}
                  >
                    {feature}
                  </Badge>
                ))}
                {restaurant.features.length > 3 && (
                  <Badge 
                    bg="outline-secondary" 
                    text="dark"
                    className="small p-1"
                    style={{ fontSize: '0.65rem' }}
                  >
                    +{restaurant.features.length - 3} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Action Button */}
          <Button 
            className="btn-restaurant btn-primary-restaurant w-100 mt-3"
            size="sm"
          >
            🍽️ View Details & Reviews
          </Button>
        </Card.Body>
      </Link>

      <style jsx>{`
        .shadow-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(255, 107, 53, 0.15) !important;
        }
        
        .restaurant-card-body {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        }
        
        .rating-system {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .rating-text {
          font-size: 0.8rem;
        }
        
        @media (max-width: 768px) {
          .restaurant-title {
            font-size: 1rem !important;
          }
        }
      `}</style>
    </Card>
  );
}

export default RestaurantCard;