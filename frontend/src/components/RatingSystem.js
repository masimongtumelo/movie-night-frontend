import React, { useState, useEffect } from 'react';

const RatingSystem = ({ initialRating = 0, onRatingChange, readOnly = false, size = 'medium', showValue = true, className = '' }) => {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(initialRating);

  // Update internal state when initialRating changes
  useEffect(() => {
    setRating(initialRating);
    setSelectedRating(initialRating);
  }, [initialRating]);

  const handleRating = (newRating) => {
    if (!readOnly) {
      setRating(newRating);
      setSelectedRating(newRating);
      if (onRatingChange) {
        onRatingChange(newRating);
      }
    }
  };

  const handleMouseEnter = (index) => {
    if (!readOnly) {
      setHoverRating(index);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverRating(0);
    }
  };

  const getStarClass = (index) => {
    if (!readOnly && hoverRating >= index) {
      return 'star hover';
    }
    if (rating >= index) {
      return 'star filled';
    }
    return 'star';
  };

  const getStarLabel = (ratingValue) => {
    const labels = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Very Good',
      5: 'Excellent'
    };
    return labels[ratingValue] || '';
  };

  const starSizes = {
    small: '1.2rem',
    medium: '1.8rem',
    large: '2.5rem'
  };

  const starSpacing = {
    small: '2px',
    medium: '4px',
    large: '6px'
  };

  return (
    <div className={`rating-system ${className}`}>
      <div 
        className="star-rating"
        style={{ 
          display: 'inline-flex',
          alignItems: 'center',
          gap: starSpacing[size]
        }}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`${getStarClass(star)} ${readOnly ? 'readonly' : ''}`}
            onClick={() => handleRating(star)}
            onMouseEnter={() => handleMouseEnter(star)}
            onMouseLeave={handleMouseLeave}
            style={{ 
              fontSize: starSizes[size],
              cursor: readOnly ? 'default' : 'pointer',
              transition: 'all 0.2s ease-in-out',
              filter: readOnly ? 'none' : 'brightness(1)',
              transform: readOnly ? 'none' : 'scale(1)'
            }}
            title={!readOnly ? `Rate ${star} star${star !== 1 ? 's' : ''} - ${getStarLabel(star)}` : ''}
          >
            ⭐
          </span>
        ))}
      </div>
      
      {/* Rating Information */}
      <div className="rating-info" style={{ marginTop: '8px' }}>
        {!readOnly && rating > 0 && showValue && (
          <div className="rating-feedback">
            <span className="rating-value text-delicious fw-bold">
              {rating}/5 - {getStarLabel(rating)}
            </span>
          </div>
        )}
        
        {readOnly && showValue && (
          <div className="rating-display">
            <span className="rating-value text-white">
              <strong>{rating}</strong>/5
              {rating > 0 && (
                <span className="text-muted ms-1">({getStarLabel(rating)})</span>
              )}
            </span>
          </div>
        )}
        
        {!readOnly && hoverRating > 0 && hoverRating !== rating && (
          <div className="rating-preview small text-muted">
            Preview: {hoverRating}/5 - {getStarLabel(hoverRating)}
          </div>
        )}
      </div>

      <style jsx>{`
        .rating-system {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
        }
        
        .star-rating {
          display: inline-flex;
          align-items: center;
        }
        
        .star {
          opacity: 0.4;
          transition: all 0.2s ease-in-out;
          filter: grayscale(0.3);
        }
        
        .star.filled {
          opacity: 1;
          filter: none;
          transform: scale(1.1);
        }
        
        .star.hover {
          opacity: 0.8;
          filter: brightness(1.2);
          transform: scale(1.15);
        }
        
        .star.readonly {
          cursor: default !important;
        }
        
        .star:not(.readonly):hover {
          transform: scale(1.2);
          filter: brightness(1.3);
        }
        
        .rating-value {
          font-size: 0.9em;
          font-weight: bold;
          margin-left: 8px;
        }
        
        .rating-feedback {
          text-align: center;
          padding: 4px 8px;
          border-radius: 12px;
          background: rgba(255, 107, 53, 0.1);
        }
        
        .rating-preview {
          text-align: center;
          font-style: italic;
          margin-top: 2px;
        }
        
        /* Animation for star selection */
        @keyframes starPop {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1.1); }
        }
        
        .star.filled {
          animation: starPop 0.3s ease-in-out;
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          .star-rating {
            gap: 2px;
          }
          
          .star {
            font-size: 1.2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

// Additional CSS that should be added to your global styles
const globalStyles = `
/* Rating System Global Styles */
.rating-system {
  font-family: inherit;
}

.star-rating {
  user-select: none;
}

.rating-value {
  color: var(--color-delicious);
}

.rating-system .text-delicious {
  color: var(--color-delicious) !important;
}

/* Enhanced star effects */
.star {
  display: inline-block;
  position: relative;
}

.star.filled::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
  border-radius: 50%;
  opacity: 0;
  animation: starGlow 2s ease-in-out infinite;
}

@keyframes starGlow {
  0%, 100% { opacity: 0; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.1); }
}

/* Accessibility improvements */
.star:focus {
  outline: 2px solid var(--color-delicious);
  outline-offset: 2px;
  border-radius: 2px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .star {
    filter: none !important;
  }
  
  .star.filled {
    filter: brightness(0) saturate(100%) !important;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .star {
    transition: none !important;
    animation: none !important;
  }
  
  .star.filled {
    animation: none !important;
  }
}
`;

// Inject global styles
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = globalStyles;
  document.head.appendChild(styleElement);
}

export default RatingSystem;