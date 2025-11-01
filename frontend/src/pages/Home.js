import React from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  // 🇱🇸 LESOTHO RESTAURANT DATA - Consistent with other components
  const featuredRestaurants = [
    {
      id: 1,
      name: "🍝 Roma Maseru",
      cuisine: "Italian",
      rating: 4.5,
      totalReviews: 127,
      priceRange: "M150-M300",
      address: "123 Pioneer Road, Maseru Central",
      description: "Authentic Italian cuisine with homemade pasta and wood-fired pizzas. Popular among expats and locals in Maseru.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop",
      features: ["🍷 South African Wines", "🍕 Wood-Fired Pizza", "🌿 Outdoor Seating", "👨‍👩‍👧‍👦 Family Friendly"]
    },
    {
      id: 2,
      name: "🌶️ Maseru Spice House",
      cuisine: "Indian",
      rating: 4.8,
      totalReviews: 89,
      priceRange: "M180-M350",
      address: "456 Parliament Street, Maseru",
      description: "Exotic Indian flavors with traditional recipes. A favorite for curry lovers in the capital city.",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop",
      features: ["🔥 Tandoori Specialties", "🥘 Vegan Options", "🍛 Lunch Buffet", "🚗 Takeaway"]
    },
    {
      id: 3,
      name: "🍣  Sushi Maseru",
      cuisine: "Ha Mafafa", 
      rating: 4.3,
      totalReviews: 203,
      priceRange: "M250-M500",
      address: "789 Kingsway, Maseru",
      description: "Fresh sushi and authentic Japanese cuisine prepared by skilled chefs. The go-to spot for Asian cuisine in Lesotho.",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop",
      features: ["🎎 Sushi Bar", "🍱 Bento Boxes", "🍶 Sake Selection", "💫 Chef's Special"]
    },
    {
      id: 4,
      name: "🍖 Lesotho Butchery & Grill",
      cuisine: "Basotho",
      rating: 4.6,
      totalReviews: 156,
      priceRange: "M120-M280",
      address: "321 Kingsway, Maseru",
      description: "Authentic Basotho cuisine featuring traditional meat dishes, pap, and moroho. Experience true Lesotho flavors in our cultural setting.",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop",
      features: ["🍖 Traditional Meat", "🌽 Pap & Moroho", "🔥 Braai Specials", "👑 Cultural Experience"]
    },
    {
      id: 5,
      name: "🏔️ Maluti Mountain Restaurant",
      cuisine: "Basotho",
      rating: 4.7,
      totalReviews: 98,
      priceRange: "M180-M400",
      address: "55 Maluti Mountains Road, Thaba-Bosiu",
      description: "Traditional Lesotho dishes with breathtaking mountain views. Famous for our seshebo and motoho prepared with local ingredients.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      features: ["🏔️ Mountain Views", "🍲 Seshebo", "🌾 Motoho", "🎵 Live Traditional Music"]
    },
    {
      id: 6, 
      name: "👑 Royal Basotho Kitchen",
      cuisine: "Basotho",
      rating: 4.9,
      totalReviews: 215,
      priceRange: "M300-M600",
      address: "78 Royal Palace Road, Maseru",
      description: "Upscale Basotho dining experience featuring royal traditional recipes and modern interpretations of Lesotho cuisine.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop",
      features: ["👑 Royal Recipes", "🍷 Local Wines", "🎭 Cultural Shows", "💫 Fine Dining"]
    }
  ];

  const getPriceRangeColor = (priceRange) => {
    if (priceRange.includes('M120') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M180') || priceRange.includes('M200')) return 'warning';
    if (priceRange.includes('M250') || priceRange.includes('M300')) return 'danger';
    return 'secondary';
  };

  const formatPriceRange = (priceRange) => {
    return `💰 ${priceRange} Maloti`;
  };

  return (
    <div style={{ 
      paddingTop: '80px', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)'
    }}>
      {/* Hero Section */}
      <section className="hero-section" style={{ padding: '100px 0' }}>
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="glow-text mb-4" style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>
                Discover Amazing Restaurants in Lesotho
              </h1>
              <p className="text-delicious mb-4 fs-5">
                Explore authentic Basotho cuisine and international flavors across the Mountain Kingdom. 
                Read genuine reviews, share your dining experiences, and find your next favorite spot in Maseru and beyond.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/restaurants">
                  <Button className="btn-restaurant btn-primary-restaurant btn-lg">
                    🍽️ Explore Lesotho Restaurants
                  </Button>
                </Link>
                <Link to="/add-review">
                  <Button className="btn-restaurant btn-secondary-restaurant btn-lg">
                    ✍️ Write Review
                  </Button>
                </Link>
              </div>
              
              {/* Stats */}
              <div className="d-flex flex-wrap gap-4 mt-4">
                <div className="text-center">
                  <div className="fs-2 text-delicious">6+</div>
                  <div className="text-muted">Restaurants</div>
                </div>
                <div className="text-center">
                  <div className="fs-2 text-delicious">888+</div>
                  <div className="text-muted">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="fs-2 text-delicious">4.6⭐</div>
                  <div className="text-muted">Average Rating</div>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="text-center">
                <div className="display-1 mb-3" style={{ fontSize: '8rem' }}>🏔️</div>
                <h3 className="text-delicious fs-2">Your Lesotho Culinary Journey Starts Here</h3>
                <p className="text-muted mt-3">
                  From traditional Basotho dishes to international cuisine in the heart of Maseru
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Restaurants */}
      <Container className="py-5">
        <div className="text-center mb-5">
          <h2 className="glow-text mb-3">🏔️ Featured Lesotho Restaurants</h2>
          <p className="text-delicious fs-5">
            Discover the best dining experiences across the Mountain Kingdom
          </p>
        </div>
        <Row>
          {featuredRestaurants.map(restaurant => (
            <Col lg={4} md={6} className="mb-4" key={restaurant.id}>
              <Card className="form-restaurant ultimate-glow h-100 shadow-lg">
                <Card.Img 
                  variant="top" 
                  src={restaurant.image}
                  style={{ height: '250px', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/300x200/ff6b35/ffffff?text=${encodeURIComponent(restaurant.name)}`;
                  }}
                />
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="glow-text fs-4 mb-1">
                      {restaurant.name}
                    </Card.Title>
                    <Badge bg={getPriceRangeColor(restaurant.priceRange)} className="fs-6">
                      {formatPriceRange(restaurant.priceRange)}
                    </Badge>
                  </div>
                  
                  <div className="rating-system mb-2">
                    <div className="star-rating">
                      {[1, 2, 3, 4, 5].map(star => (
                        <span 
                          key={star} 
                          className={star <= restaurant.rating ? 'star filled' : 'star'}
                          style={{ fontSize: '1.2rem' }}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="rating-value text-white ms-2">
                      {restaurant.rating} ({restaurant.totalReviews} reviews)
                    </span>
                  </div>
                  
                  <div className="d-flex align-items-center mb-3">
                    <Badge bg="success" className="me-2">
                      🍽️ {restaurant.cuisine}
                    </Badge>
                    <small className="text-muted">📍 {restaurant.address}</small>
                  </div>
                  
                  <p className="text-white flex-grow-1">{restaurant.description}</p>
                  
                  {/* Features */}
                  <div className="mb-3">
                    <div className="d-flex flex-wrap gap-1">
                      {restaurant.features.slice(0, 3).map((feature, index) => (
                        <Badge 
                          key={index}
                          bg="outline-light" 
                          text="dark"
                          className="p-1 small"
                          style={{ background: 'rgba(255, 255, 255, 0.1)' }}
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Link to={`/restaurant/${restaurant.id}`}>
                    <Button className="btn-restaurant btn-primary-restaurant w-100 mt-auto">
                      🍽️ View Details & Reviews
                    </Button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        {/* View All Button */}
        <div className="text-center mt-4">
          <Link to="/restaurants">
            <Button className="btn-restaurant btn-secondary-restaurant btn-lg">
              🏔️ View All Lesotho Restaurants
            </Button>
          </Link>
        </div>
      </Container>

      {/* Features Section */}
      <Container className="py-5">
        <div className="text-center mb-5">
          <h2 className="glow-text">🌟 Why Choose Lesotho Food Guide?</h2>
          <p className="text-delicious fs-5">Everything you need for the perfect dining experience in Lesotho</p>
        </div>
        <Row className="text-center">
          <Col md={4} className="mb-4">
            <div className="p-4 form-restaurant h-100 ultimate-glow">
              <div className="display-4 mb-3">⭐</div>
              <h4 className="glow-text">Rate & Review</h4>
              <p className="text-white">
                Share your authentic Lesotho dining experiences with detailed ratings and honest reviews of traditional Basotho cuisine
              </p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="p-4 form-restaurant h-100 ultimate-glow">
              <div className="display-4 mb-3">🔍</div>
              <h4 className="glow-text">Discover Local Gems</h4>
              <p className="text-white">
                Find hidden culinary treasures and popular spots across Maseru and Lesotho based on genuine user reviews
              </p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="p-4 form-restaurant h-100 ultimate-glow">
              <div className="display-4 mb-3">💬</div>
              <h4 className="glow-text">Foodie Community</h4>
              <p className="text-white">
                Join a vibrant community of food enthusiasts sharing their culinary journeys throughout the Mountain Kingdom
              </p>
            </div>
          </Col>
        </Row>
        
        {/* Additional Lesotho-specific features */}
        <Row className="text-center mt-4">
          <Col md={4} className="mb-4">
            <div className="p-4 form-restaurant h-100 ultimate-glow">
              <div className="display-4 mb-3">🏔️</div>
              <h4 className="glow-text">Basotho Cuisine</h4>
              <p className="text-white">
                Explore authentic traditional dishes like pap, moroho, seshebo, and motoho with detailed descriptions
              </p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="p-4 form-restaurant h-100 ultimate-glow">
              <div className="display-4 mb-3">💰</div>
              <h4 className="glow-text">Local Pricing</h4>
              <p className="text-white">
                Get accurate price ranges in Maloti to help you plan your dining budget across Lesotho
              </p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="p-4 form-restaurant h-100 ultimate-glow">
              <div className="display-4 mb-3">📍</div>
              <h4 className="glow-text">Lesotho Locations</h4>
              <p className="text-white">
                Find restaurants in Maseru, Thaba-Bosiu, and throughout the beautiful Maluti Mountains region
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* CTA Section */}
      <Container className="py-5 text-center">
        <div className="form-restaurant p-5 ultimate-glow">
          <h2 className="glow-text mb-3">Ready to Explore Lesotho's Culinary Scene?</h2>
          <p className="text-delicious fs-5 mb-4">
            Join thousands of food lovers discovering the best restaurants across the Mountain Kingdom
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/restaurants">
              <Button className="btn-restaurant btn-primary-restaurant btn-lg">
                🍽️ Start Exploring
              </Button>
            </Link>
            <Link to="/add-review">
              <Button className="btn-restaurant btn-secondary-restaurant btn-lg">
                ✍️ Share Your Experience
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Home;