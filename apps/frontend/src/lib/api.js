const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function request(path, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    let message = 'Terjadi kesalahan pada server';
    try {
      const body = await res.json();
      message = body.message || body.error || message;
    } catch (_) {
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) return null;
  return res.json();
}

export const authApi = {
  checkEmail: (email) =>
    request('/api/auth/check-email', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  requestOtp: (email) =>
    request('/api/auth/otp-request', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  verifyOtp: (email, otp) =>
    request('/api/auth/otp-verify', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    }),

  register: (payload) =>
    request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

export const unitApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/units${qs ? '?' + qs : ''}`);
  },
  get: (unitId) => request(`/units/${unitId}`),
  create: (payload) =>
    request('/units', { method: 'POST', body: JSON.stringify(payload) }),
  update: (unitId, payload) =>
    request(`/units/${unitId}`, { method: 'PUT', body: JSON.stringify(payload) }),
  delete: (unitId) => request(`/units/${unitId}`, { method: 'DELETE' }),
  updateTopics: (unitId, topicIds) =>
    request(`/units/${unitId}/topics`, { method: 'PUT', body: JSON.stringify({ topicIds }) }),
  addPost: (unitId, payload) =>
    request(`/units/${unitId}/posts`, { method: 'POST', body: JSON.stringify(payload) }),
  removePost: (unitId, postId) =>
    request(`/units/${unitId}/posts?postId=${postId}`, { method: 'DELETE' }),
  reorder: (unitId, postIds) =>
    request(`/units/${unitId}/reorder`, { method: 'PUT', body: JSON.stringify({ postIds }) }),
  follow: (unitId) => request(`/units/${unitId}/follow`, { method: 'POST' }),
  unfollow: (unitId) => request(`/units/${unitId}/follow`, { method: 'DELETE' }),
};

export const postApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/posts${qs ? '?' + qs : ''}`);
  },
  get: (postId) => request(`/posts/${postId}`),
  create: (payload) =>
    request('/posts', { method: 'POST', body: JSON.stringify(payload) }),
  update: (postId, payload) =>
    request(`/posts/${postId}`, { method: 'PUT', body: JSON.stringify(payload) }),
  delete: (postId) => request(`/posts/${postId}`, { method: 'DELETE' }),
  like: (postId) => request(`/posts/${postId}/like`, { method: 'POST' }),
  unlike: (postId) => request(`/posts/${postId}/like`, { method: 'DELETE' }),
  save: (postId) => request(`/posts/${postId}/save`, { method: 'POST' }),
  unsave: (postId) => request(`/posts/${postId}/save`, { method: 'DELETE' }),
};

export const topicApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/topics${qs ? '?' + qs : ''}`);
  },
  get: (topicId) => request(`/topics/${topicId}`),
  create: (payload) =>
    request('/topics', { method: 'POST', body: JSON.stringify(payload) }),
  update: (topicId, payload) =>
    request(`/topics/${topicId}`, { method: 'PUT', body: JSON.stringify(payload) }),
  delete: (topicId) => request(`/topics/${topicId}`, { method: 'DELETE' }),
  follow: (topicId) => request(`/topics/${topicId}/follow`, { method: 'POST' }),
  unfollow: (topicId) => request(`/topics/${topicId}/follow`, { method: 'DELETE' }),
};

export const professionalApi = {
  listByTopic: (topicId, params = {}) => {
    const qs = new URLSearchParams({ topicId, ...params }).toString();
    return request(`/professionals${qs ? '?' + qs : ''}`);
  },
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/professionals${qs ? '?' + qs : ''}`);
  },
};

export const messageApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/messages${qs ? '?' + qs : ''}`);
  },
};

export const commentApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/comments${qs ? '?' + qs : ''}`);
  },
};

export const channelApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/channels${qs ? '?' + qs : ''}`);
  },
};

export const contentApi = {
  get: (id) => request(`/posts/${id}`),
};