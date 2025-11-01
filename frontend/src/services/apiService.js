// services/apiService.js

const API_BASE_URL = 'http://localhost:3001/api'; // Adjust based on your backend

// Simulated database for demo
let reviewsDB = JSON.parse(localStorage.getItem('reviewsDB')) || [];
let restaurantsDB = JSON.parse(localStorage.getItem('restaurantsDB')) || [
  {
    id: "1",
    name: "🍝 Roma Italian Maseru",
    cuisine: "Italian",
    priceRange: "M150-M300",
    address: "123 Pioneer Road, Maseru Central",
    description: "Authentic Italian cuisine with homemade pasta and wood-fired pizzas.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop",
    rating: 4.5,
    totalReviews: 24
  },
  {
    id: "2",
    name: "🍖 Lesotho Butchery & Grill",
    cuisine: "Basotho",
    priceRange: "M120-M280",
    address: "321 Kingsway, Maseru",
    description: "Authentic Basotho cuisine featuring traditional meat dishes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop",
    rating: 4.2,
    totalReviews: 18
  },
  {
    id: "3",
    name: "🏔️ Maluti Mountain Restaurant",
    cuisine: "Basotho",
    priceRange: "M180-M400",
    address: "55 Maluti Mountains Road, Thaba-Bosiu",
    description: "Traditional Basotho food with stunning mountain views.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    rating: 4.7,
    totalReviews: 32
  }
];

// Save to localStorage
const saveToStorage = () => {
  localStorage.setItem('reviewsDB', JSON.stringify(reviewsDB));
  localStorage.setItem('restaurantsDB', JSON.stringify(restaurantsDB));
};

export const apiService = {
  // Restaurant methods
  async getAllRestaurants() {
    try {
      // In a real app, this would be an API call
      // const response = await fetch(`${API_BASE_URL}/restaurants`);
      // return await response.json();
      return restaurantsDB;
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      throw error;
    }
  },

  async getRestaurantById(id) {
    try {
      // const response = await fetch(`${API_BASE_URL}/restaurants/${id}`);
      // return await response.json();
      return restaurantsDB.find(restaurant => restaurant.id === id);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
      throw error;
    }
  },

  // Review methods
  async addReview(reviewData) {
    try {
      // const response = await fetch(`${API_BASE_URL}/reviews`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(reviewData)
      // });
      // return await response.json();

      const newReview = {
        id: `review-${Date.now()}`,
        ...reviewData
      };
      
      reviewsDB.push(newReview);
      saveToStorage();
      return newReview;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  },

  async getUserReviews(userId) {
    try {
      // const response = await fetch(`${API_BASE_URL}/reviews/user/${userId}`);
      // return await response.json();
      return reviewsDB.filter(review => review.userId === userId);
    } catch (error) {
      console.error('Error fetching user reviews:', error);
      throw error;
    }
  },

  async getRestaurantReviews(restaurantId) {
    try {
      // const response = await fetch(`${API_BASE_URL}/reviews/restaurant/${restaurantId}`);
      // return await response.json();
      return reviewsDB.filter(review => review.restaurantId === restaurantId);
    } catch (error) {
      console.error('Error fetching restaurant reviews:', error);
      throw error;
    }
  },

  async updateReview(reviewId, reviewData) {
    try {
      // const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(reviewData)
      // });
      // return await response.json();

      const index = reviewsDB.findIndex(review => review.id === reviewId);
      if (index !== -1) {
        reviewsDB[index] = { ...reviewsDB[index], ...reviewData };
        saveToStorage();
        return reviewsDB[index];
      }
      throw new Error('Review not found');
    } catch (error) {
      console.error('Error updating review:', error);
      throw error;
    }
  },

  async deleteReview(reviewId) {
    try {
      // const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
      //   method: 'DELETE'
      // });
      // return await response.json();

      const index = reviewsDB.findIndex(review => review.id === reviewId);
      if (index !== -1) {
        reviewsDB.splice(index, 1);
        saveToStorage();
        return { success: true };
      }
      throw new Error('Review not found');
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  }
};

export default apiService;