import API from './api';

export const bannerService = {
  getAll: async () => {
    const response = await API.get('/banners');
    return response.data;
  },
  create: async (data) => {
    const response = await API.post('/banners', data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await API.put(`/banners/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await API.delete(`/banners/${id}`);
    return response.data;
  }
};
