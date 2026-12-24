const BASE_URL = 'https://forum-api.dicoding.dev/v1';
const TOKEN_KEY = 'accessToken';
const TIMEOUT = 15000;

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function putAccessToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeAccessToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = {};
  const token = getAccessToken();

  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers['Content-Type'] = 'application/json';

  let result;

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(TIMEOUT),
    });
    result = await response.json();
  } catch {
    // Server mati, terlalu lama membalas, atau membalas halaman HTML.
    throw new TypeError('Server sedang bermasalah. Coba lagi nanti.');
  }

  if (result.status !== 'success') {
    throw new Error(result.message);
  }

  return result.data;
}

export async function getAllThreads() {
  const { threads } = await request('/threads');
  return threads;
}

export async function getAllUsers() {
  const { users } = await request('/users');
  return users;
}

export async function register({ name, email, password }) {
  const { user } = await request('/register', { method: 'POST', body: { name, email, password } });
  return user;
}

export async function login({ email, password }) {
  const { token } = await request('/login', { method: 'POST', body: { email, password } });
  return token;
}

export async function getOwnProfile() {
  const { user } = await request('/users/me');
  return user;
}

export async function getThreadDetail(id) {
  const { detailThread } = await request(`/threads/${id}`);
  return detailThread;
}

export async function createThread({ title, body, category }) {
  const { thread } = await request('/threads', { method: 'POST', body: { title, body, category } });
  return thread;
}

export async function createComment({ threadId, content }) {
  const { comment } = await request(`/threads/${threadId}/comments`, { method: 'POST', body: { content } });
  return comment;
}

const VOTE_PATHS = { 1: 'up-vote', 0: 'neutral-vote', '-1': 'down-vote' };

export function voteThread({ threadId, vote }) {
  return request(`/threads/${threadId}/${VOTE_PATHS[vote]}`, { method: 'POST' });
}

export function voteComment({ threadId, commentId, vote }) {
  return request(`/threads/${threadId}/comments/${commentId}/${VOTE_PATHS[vote]}`, { method: 'POST' });
}

export async function getLeaderboards() {
  const { leaderboards } = await request('/leaderboards');
  return leaderboards;
}
