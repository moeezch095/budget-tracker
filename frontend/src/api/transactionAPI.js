// frontend/src/api/transactionAPI.js

import axios from 'axios';

// Backend ka URL
const API_URL = 'http://localhost:5000/api/transactions';

// 📡 API FUNCTION 1: Sare transactions get karo
export const getAllTransactions = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching transactions:', error);
    throw error;
  }
};

// 📡 API FUNCTION 2: Naya transaction add karo
export const createTransaction = async (transactionData) => {
  try {
    const response = await axios.post(API_URL, transactionData);
    return response.data;
  } catch (error) {
    console.error('Error creating transaction:', error);
    throw error;
  }
};

// 📡 API FUNCTION 3: Transaction delete karo
export const deleteTransaction = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting transaction:', error);
    throw error;
  }
};
