import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/auth';

export const signup = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, userData);
    return response.data;
  } catch (error) {
    // Handle error and provide feedback
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Signup failed');
    } else {
      throw new Error('Network error or server is not responding');
    }
  }
};

export const login = async (userData) => {
  try {
    console.log('Attempting login with:', userData);
    const response = await axios.post(`${API_URL}/login`, userData);
    console.log('Login response:', response.data);
    localStorage.setItem('userId', response.data.user._id); // Store userId instead of token
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    if (error.response) {
      console.error('Error response:', error.response.data);
      throw new Error(error.response.data.message || 'Login failed');
    } else if (error.request) {
      console.error('No response received:', error.request);
      throw new Error('No response from server');
    } else {
      console.error('Error setting up request:', error.message);
      throw new Error('Error setting up request');
    }
  }
};
