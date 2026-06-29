import API from './api';

export const promoService = {
  getAll: async () => {
    const response = await API.get('/promos');
    return response.data;
  },
  create: async (data) => {
    const response = await API.post('/promos', data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await API.put(`/promos/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await API.delete(`/promos/${id}`);
    return response.data;
  }
};
