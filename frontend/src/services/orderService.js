import API from './api';

export const orderService = {
  create: async (data) => {
    const response = await API.post('/orders', data);
    return response.data;
  },
  getMyOrders: async () => {
    const response = await API.get('/orders/my');
    return response.data;
  },
  getAll: async () => {
    const response = await API.get('/orders');
    return response.data;
  },
  updateStatus: async (id, data) => {
    const response = await API.put(`/orders/${id}`, data);
    return response.data;
  },
  cancel: async (id, data) => {
    const response = await API.put(`/orders/${id}/cancel`, data);
    return response.data;
  },
  refund: async (id, data) => {
    const response = await API.put(`/orders/${id}/refund`, data);
    return response.data;
  },
  receive: async (id) => {
    const response = await API.put(`/orders/${id}/receive`);
    return response.data;
  }
};

