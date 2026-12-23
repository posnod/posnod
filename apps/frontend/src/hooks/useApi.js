'use client';

import { useState, useEffect, useCallback } from 'react';
import { authApi, postApi, topicApi, unitApi, professionalApi, commentApi, channelApi, contentApi, messageApi } from '@/lib/api';

export function useCheckEmail() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkEmail = async (email) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.checkEmail(email);
      return data;
    } catch (err) {
      setError(err.message || 'Gagal memeriksa email');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { checkEmail, loading, error };
}

export function useRequestOtp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestOtp = async (email) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.requestOtp(email);
      return data;
    } catch (err) {
      setError(err.message || 'Gagal mengirim OTP');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { requestOtp, loading, error };
}

export function useVerifyOtp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const verifyOtp = async (email, otp) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.verifyOtp(email, otp);
      return data;
    } catch (err) {
      setError(err.message || 'Gagal verifikasi OTP');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { verifyOtp, loading, error };
}

export function useCompleteRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const completeRegister = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.register(payload);
      return data;
    } catch (err) {
      setError(err.message || 'Gagal mendaftarkan akun');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { completeRegister, loading, error };
}

export function usePosts(params = {}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await postApi.list(params);
      setPosts(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat postingan');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  return { posts, loading, error, refetch: fetchPosts };
}

export function useTopics(params = {}) {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTopics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await topicApi.list(params);
      setTopics(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat topik');
      setTopics([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchTopics(); }, [fetchTopics]);

  return { topics, loading, error, refetch: fetchTopics };
}

export function useUnits(params = {}) {
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUnits = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await unitApi.list(params);
      setUnits(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat unit');
      setUnits([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchUnits(); }, [fetchUnits]);

  return { units, loading, error, refetch: fetchUnits };
}

export function useProfessionalsByTopic(topicId, params = {}) {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfessionals = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await professionalApi.listByTopic(topicId, params);
      setProfessionals(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat profesional');
      setProfessionals([]);
    } finally {
      setLoading(false);
    }
  }, [topicId, JSON.stringify(params)]);

  useEffect(() => { fetchProfessionals(); }, [fetchProfessionals]);

  return { professionals, loading, error, refetch: fetchProfessionals };
}

export function useComments(params = {}) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchComments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await commentApi.list(params);
      setComments(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat tanggapan');
      setComments([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchComments(); }, [fetchComments]);

  return { comments, loading, error, refetch: fetchComments };
}

export function useChannels(params = {}) {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchChannels = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await channelApi.list(params);
      setChannels(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat saluran');
      setChannels([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchChannels(); }, [fetchChannels]);

  return { channels, loading, error, refetch: fetchChannels };
}

export function useContent(id) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContent = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      const data = await contentApi.get(id);
      setContent(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat konten');
      setContent(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchContent(); }, [fetchContent]);

  return { content, loading, error, refetch: fetchContent };
}

export function useMessages(params = {}) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await messageApi.list(params);
      setMessages(response.data || response || []);
    } catch (err) {
      setError(err.message || 'Gagal memuat pesan');
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  return { messages, loading, error, refetch: fetchMessages };
}
