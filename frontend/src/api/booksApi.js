const API_BASE_URL = 'http://localhost:8081/api';
const BOOKS_BASE_URL = `${API_BASE_URL}/books`;

function getAuthHeader() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.accessToken) {
    return { 'Authorization': 'Bearer ' + user.accessToken };
  } else {
    return {};
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    let message = `Yêu cầu thất bại (${response.status})`;
    try {
      const data = await response.json();
      message = data.message || data.error || message;
    } catch { }
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}

export async function getBooks() {
  const response = await fetch(BOOKS_BASE_URL, {
    headers: getAuthHeader()
  });
  return handleResponse(response);
}

export async function getBookById(id) {
  const response = await fetch(`${BOOKS_BASE_URL}/${id}`, {
    headers: getAuthHeader()
  });
  return handleResponse(response);
}

export async function createBook(payload) {
  const response = await fetch(BOOKS_BASE_URL, {
    method: 'POST',
    headers: { 
        ...getAuthHeader(),
        'Content-Type': 'application/json' 
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updateBook(id, payload) {
  const response = await fetch(`${BOOKS_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 
        ...getAuthHeader(),
        'Content-Type': 'application/json' 
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deleteBook(id) {
  const response = await fetch(`${BOOKS_BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: getAuthHeader()
  });
  return handleResponse(response);
}

export async function searchBooks(keyword) {
  const response = await fetch(`${BOOKS_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`, {
    headers: getAuthHeader()
  });
  return handleResponse(response);
}

export async function register(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });
    return handleResponse(response);
}

export async function login(username, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });
    const data = await handleResponse(response);
    if (data.accessToken) {
        localStorage.setItem('user', JSON.stringify(data));
    }
    return data;
}

export function logout() {
    localStorage.removeItem('user');
}

export function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user'));
}

export async function chatWithAI(message) {
  const response = await fetch(`${API_BASE_URL}/chatbot/chat?message=${encodeURIComponent(message)}`, {
    headers: getAuthHeader()
  });
  return handleResponse(response);
}

export async function createOrder(items) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: { 
        ...getAuthHeader(),
        'Content-Type': 'application/json' 
    },
    body: JSON.stringify({ items }),
  });
  return handleResponse(response);
}

export async function getUsers() {
  const response = await fetch(`${API_BASE_URL}/users`, {
    headers: getAuthHeader()
  });
  return handleResponse(response);
}

export async function createUserAccount(payload) {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 
        ...getAuthHeader(),
        'Content-Type': 'application/json' 
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}
