import API from './api';

export const userService = {
  getAll: async () => {
    const response = await API.get('/auth/users');
    return response.data;
  }
};
