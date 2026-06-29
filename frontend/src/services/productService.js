import API from './api';

export const productService = {
  getAll: async (params = {}) => {
    const response = await API.get('/products', { params });
    return response.data;
  },
  getBySlug: async (slug) => {
    const response = await API.get(`/products/${slug}`);
    return response.data;
  },
  create: async (data) => {
    const response = await API.post('/products', data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await API.put(`/products/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await API.delete(`/products/${id}`);
    return response.data;
  }
};
