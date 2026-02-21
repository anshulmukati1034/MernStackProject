import api, { setAuth } from './api.js';

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  setAuth(null);
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user')||'null');
};

export const refreshMe = async () => {
  try{
    const res = await api.get('/auth/me');
    localStorage.setItem('user', JSON.stringify(res.data.user));
    return res.data.user;
  }catch(err){ return null; }
}; 
