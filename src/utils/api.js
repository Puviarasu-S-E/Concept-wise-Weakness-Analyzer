const BASE_URL = 'http://localhost:5000/api';

export const getToken = () => localStorage.getItem('token');
export const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');
export const setAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const headers = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

// Auth
export const registerAPI = (data) =>
  fetch(`${BASE_URL}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());

export const loginAPI = (data) =>
  fetch(`${BASE_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());

export const updateProfileAPI = (name) =>
  fetch(`${BASE_URL}/auth/profile`, { method: 'PUT', headers: headers(), body: JSON.stringify({ name }) }).then(r => r.json());

// Subjects
export const getSubjectsAPI = () =>
  fetch(`${BASE_URL}/subjects`, { headers: headers() }).then(r => r.json());

export const addSubjectAPI = (name) =>
  fetch(`${BASE_URL}/subjects`, { method: 'POST', headers: headers(), body: JSON.stringify({ name }) }).then(r => r.json());

export const updateSubjectAPI = (id, name) =>
  fetch(`${BASE_URL}/subjects/${id}`, { method: 'PUT', headers: headers(), body: JSON.stringify({ name }) }).then(r => r.json());

export const deleteSubjectAPI = (id) =>
  fetch(`${BASE_URL}/subjects/${id}`, { method: 'DELETE', headers: headers() }).then(r => r.json());

// Topics
export const addTopicAPI = (subject_id, name, level) =>
  fetch(`${BASE_URL}/topics`, { method: 'POST', headers: headers(), body: JSON.stringify({ subject_id, name, level }) }).then(r => r.json());

export const updateTopicAPI = (id, level) =>
  fetch(`${BASE_URL}/topics/${id}`, { method: 'PUT', headers: headers(), body: JSON.stringify({ level }) }).then(r => r.json());

export const deleteTopicAPI = (id) =>
  fetch(`${BASE_URL}/topics/${id}`, { method: 'DELETE', headers: headers() }).then(r => r.json());
