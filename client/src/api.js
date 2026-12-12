import { t } from './i18n';

// API base URL - will use relative path for Expo development with tunnel
// In production, this would be the Vercel/Ngrok URL
const API_BASE = 'http://localhost:4000/api/v1';

// Helper to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }
  
  return data;
};

// Salons API
export const fetchSalons = async () => {
  const response = await fetch(`${API_BASE}/salons`);
  return handleResponse(response);
};

export const selectSalon = async (salon) => {
  // Store the current salon ID in localStorage or AsyncStorage
  // For now, just log it
  console.log('Salão selecionado:', salon.id, salon.name);
  return true;
};

// Users API
export const fetchUsers = async (salonId) => {
  const response = await fetch(`${API_BASE}/users?salon_id=${salonId}`);
  return handleResponse(response);
};

// Services API
export const fetchServices = async (salonId) => {
  const response = await fetch(`${API_BASE}/services?salon_id=${salonId}`);
  return handleResponse(response);
};

// Appointments API
export const createAppointment = async (appointmentData) => {
  const response = await fetch(`${API_BASE}/appointments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(appointmentData),
  });
  return handleResponse(response);
};

export const fetchAppointments = async (salonId, params = {}) => {
  let url = `${API_BASE}/appointments?salon_id=${salonId}`;
  
  if (params.status) {
    url += `&status=${params.status}`;
  }
  
  if (params.date) {
    url += `&date=${params.date}`;
  }
  
  const response = await fetch(url);
  return handleResponse(response);
};

// Export translation helper
export { t };

export default {
  fetchSalons,
  selectSalon,
  fetchUsers,
  fetchServices,
  createAppointment,
  fetchAppointments,
};