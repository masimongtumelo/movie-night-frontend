import React, { useState, useEffect } from 'react';
import { Form, InputGroup, Button, Dropdown, Badge, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ 
  onSearch, 
  placeholder = "🔍 Search Lesotho restaurants...", 
  size = "lg",
  showSuggestions = true,
  className = ""
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const navigate = useNavigate();

  // 🇱🇸 LESOTHO RESTAURANT DATA - Same as your other components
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
      features: ["🍷 South African Wines", "🍕 Wood-Fired Pizza", "🌿 Outdoor Seating"]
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
      features: ["🔥 Tandoori Specialties", "🥘 Vegan Options", "🍛 Lunch Buffet"]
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
      features: ["🎎 Sushi Bar", "🍱 Bento Boxes", "🍶 Sake Selection"]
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
      features: ["🍖 Traditional Meat", "🌽 Pap & Moroho", "🔥 Braai Specials"]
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
      features: ["🏔️ Mountain Views", "🍲 Seshebo", "🌾 Motoho"]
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
      features: ["👑 Royal Recipes", "🍷 Local Wines", "🎭 Cultural Shows"]
    }
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const savedSearches = localStorage.getItem('lesothoRecentSearches');
    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }
  }, []);

  // Save search to recent searches
  const saveToRecentSearches = (term) => {
    if (!term.trim()) return;
    
    const updatedSearches = [
      term,
      ...recentSearches.filter(s => s !== term)
    ].slice(0, 5); // Keep only 5 most recent
    
    setRecentSearches(updatedSearches);
    localStorage.setItem('lesothoRecentSearches', JSON.stringify(updatedSearches));
  };

  // Search through Lesotho restaurants
  const searchRestaurants = (term) => {
    if (!term.trim()) return [];
    
    const searchTerm = term.toLowerCase();
    
    return mockRestaurants.filter(restaurant => {
      const searchFields = [
        restaurant.name,
        restaurant.cuisine,
        restaurant.description,
        restaurant.address,
        ...restaurant.features
      ];
      
      return searchFields.some(field => 
        field.toLowerCase().includes(searchTerm)
      );
    });
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim() && showSuggestions) {
      const results = searchRestaurants(value);
      setSuggestions(results);
      setShowDropdown(true);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      saveToRecentSearches(searchTerm);
      performSearch(searchTerm);
    }
  };

  const performSearch = (term) => {
    const results = searchRestaurants(term);
    
    if (onSearch) {
      onSearch(results, term);
    } else {
      // Default behavior - navigate to search results
      navigate('/search', { 
        state: { 
          results, 
          searchTerm: term,
          totalResults: results.length 
        } 
      });
    }
    
    setShowDropdown(false);
  };

  const handleSuggestionClick = (restaurant) => {
    navigate(`/restaurant/${restaurant.id}`);
    setShowDropdown(false);
    setSearchTerm('');
  };

  const handleRecentSearchClick = (term) => {
    setSearchTerm(term);
    performSearch(term);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('lesothoRecentSearches');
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

  const getPriceRangeColor = (priceRange) => {
    if (priceRange.includes('M100') || priceRange.includes('M120') || priceRange.includes('M150')) return 'success';
    if (priceRange.includes('M180') || priceRange.includes('M200')) return 'warning';
    if (priceRange.includes('M250') || priceRange.includes('M300')) return 'danger';
    return 'secondary';
  };

  const inputSizes = {
    sm: 'form-control-sm',
    md: '',
    lg: 'form-control-lg'
  };

  return (
    <div className={`search-container position-relative ${className}`}>
      <Form onSubmit={handleSubmit}>
        <InputGroup size={size}>
          <Form.Control
            type="text"
            placeholder={placeholder}
            value={searchTerm}
            onChange={handleInputChange}
            className={`form-control-restaurant ${inputSizes[size]}`}
            style={{
              borderRight: 'none',
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white'
            }}
            onFocus={() => {
              if (recentSearches.length > 0 && !searchTerm) {
                setShowDropdown(true);
              }
            }}
            onBlur={() => {
              setTimeout(() => setShowDropdown(false), 200);
            }}
          />
          <Button 
            variant="primary" 
            type="submit"
            className="btn-restaurant btn-primary-restaurant px-4"
            disabled={!searchTerm.trim()}
            style={{
              borderLeft: 'none'
            }}
          >
            <span className="me-2">🔍</span>
            Search
          </Button>
        </InputGroup>
      </Form>

      {/* Search Suggestions Dropdown */}
      {showDropdown && (
        <Card 
          className="position-absolute w-100 mt-1 shadow-lg border-0"
          style={{
            zIndex: 1000,
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            maxHeight: '400px',
            overflowY: 'auto'
          }}
        >
          <Card.Body className="p-0">
            {/* Recent Searches */}
            {!searchTerm && recentSearches.length > 0 && (
              <div className="p-3 border-bottom border-secondary">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <small className="text-muted fw-bold">📝 Recent Searches</small>
                  <Button
                    variant="link"
                    className="text-muted p-0"
                    onClick={clearRecentSearches}
                    size="sm"
                  >
                    <small>Clear</small>
                  </Button>
                </div>
                {recentSearches.map((term, index) => (
                  <div
                    key={index}
                    className="search-suggestion-item p-2 rounded hover-cursor"
                    onClick={() => handleRecentSearchClick(term)}
                    style={{
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div className="d-flex align-items-center">
                      <span className="text-muted me-2">🕒</span>
                      <span className="text-white">{term}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Search Suggestions */}
            {searchTerm && (
              <div className="p-3">
                <small className="text-muted fw-bold mb-2 d-block">
                  🔍 Search Results for "{searchTerm}"
                  <Badge bg="primary" className="ms-2">
                    {suggestions.length} found
                  </Badge>
                </small>
                
                {suggestions.length > 0 ? (
                  suggestions.map(restaurant => (
                    <div
                      key={restaurant.id}
                      className="search-suggestion-item p-3 border-bottom border-secondary hover-cursor"
                      onClick={() => handleSuggestionClick(restaurant)}
                      style={{
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div className="d-flex align-items-start">
                        <div className="me-3 fs-5">
                          {getCuisineIcon(restaurant.cuisine)}
                        </div>
                        <div className="flex-grow-1">
                          <h6 className="text-delicious mb-1">{restaurant.name}</h6>
                          <div className="d-flex flex-wrap gap-2 mb-2">
                            <Badge bg="success" className="small">
                              {restaurant.cuisine}
                            </Badge>
                            <Badge bg={getPriceRangeColor(restaurant.priceRange)} className="small">
                              {restaurant.priceRange}
                            </Badge>
                            <Badge bg="warning" text="dark" className="small">
                              ⭐ {restaurant.rating}
                            </Badge>
                          </div>
                          <small className="text-muted d-block">{restaurant.address}</small>
                          <small className="text-white-50">{restaurant.description}</small>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center p-4">
                    <div className="fs-1 mb-2">🍽️</div>
                    <h6 className="text-muted">No restaurants found</h6>
                    <small className="text-muted">
                      Try searching for "Basotho", "Italian", "Maseru", or specific dishes
                    </small>
                  </div>
                )}
              </div>
            )}

            {/* Search Tips */}
            <div className="p-3 bg-dark rounded-bottom">
              <small className="text-muted d-block mb-1">💡 Search Tips:</small>
              <div className="d-flex flex-wrap gap-2">
                <Badge bg="outline-light" text="dark" className="small">
                  🏔️ Basotho
                </Badge>
                <Badge bg="outline-light" text="dark" className="small">
                  🍝 Italian
                </Badge>
                <Badge bg="outline-light" text="dark" className="small">
                  🌶️ Indian
                </Badge>
                <Badge bg="outline-light" text="dark" className="small">
                  📍 Maseru
                </Badge>
              </div>
            </div>
          </Card.Body>
        </Card>
      )}

      <style jsx>{`
        .search-suggestion-item:hover {
          background: rgba(255, 107, 53, 0.1) !important;
          transform: translateX(5px);
        }
        
        .hover-cursor {
          cursor: pointer;
        }
        
        .search-container {
          min-width: 300px;
        }
        
        @media (max-width: 768px) {
          .search-container {
            min-width: 250px;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchBar;