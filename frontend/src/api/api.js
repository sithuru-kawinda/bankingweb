import axios from 'axios'

const BASE = ''  // Vite proxy handles /auth and /api → localhost:8080

// Auth
export const authRegister = (data) => axios.post(`${BASE}/auth/register`, data)
export const authLogin    = (data) => axios.post(`${BASE}/auth/login`, data)

// Account
export const createAccount = (data)         => axios.post(`${BASE}/api/v1/accountcreate`, data)
export const getAccount    = (userId)        => axios.get(`${BASE}/api/v1/account/${userId}`)
export const getBalance    = (userId)        => axios.get(`${BASE}/api/v1/balance/${userId}`)
export const updateBalance = (userId, data)  => axios.put(`${BASE}/api/v1/balance/${userId}`, data)

// Transactions
export const transfer    = (data)   => axios.post(`${BASE}/api/v1/transaction/transfer`, data)
export const debit       = (data)   => axios.post(`${BASE}/api/v1/transaction/debit`, data)
export const credit      = (data)   => axios.post(`${BASE}/api/v1/transaction/credit`, data)
export const getHistory  = (userId) => axios.get(`${BASE}/api/v1/transaction/history/${userId}`)
