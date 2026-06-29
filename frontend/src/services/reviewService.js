import API from './api';

export const reviewService = {
  getProductReviews: async (productId) => {
    const response = await API.get(`/products/${productId}/reviews`);
    return response.data;
  },
  createReview: async (productId, data) => {
    const response = await API.post(`/products/${productId}/reviews`, data);
    return response.data;
  }
};
