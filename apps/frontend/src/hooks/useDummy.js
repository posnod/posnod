'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  dummyTopics,
  dummyProfessionals,
  dummyUnits,
  dummyPosts,
  dummyVideoContent,
  dummyArticleContent,
  dummyTanggapan,
  dummySaluran,
} from '@/app/DummyDate';

const EMPTY = { data: [], loading: false, error: null, refetch: () => {} };

export function useTopics(params = {}) {
  const [topics, setTopics] = useState(dummyTopics);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTopics(dummyTopics);
    setLoading(false);
    setError(null);
  }, []);

  return { topics, loading, error, refetch: useCallback(() => {}, []) };
}

export function useUnits(params = {}) {
  const [units, setUnits] = useState(dummyUnits);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setUnits(dummyUnits);
    setLoading(false);
    setError(null);
  }, []);

  return { units, loading, error, refetch: useCallback(() => {}, []) };
}

export function usePosts(params = {}) {
  const [posts, setPosts] = useState(dummyPosts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setPosts(dummyPosts);
    setLoading(false);
    setError(null);
  }, []);

  return { posts, loading, error, refetch: useCallback(() => {}, []) };
}

export function useProfessionalsByTopic(topicId, params = {}) {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!topicId) {
      setProfessionals([]);
      return;
    }
    const filtered = dummyProfessionals.filter((p) =>
      p.topics.some((t) => t.id === topicId)
    );
    setProfessionals(filtered);
    setLoading(false);
    setError(null);
  }, [topicId]);

  return { professionals, loading, error, refetch: useCallback(() => {}, [topicId]) };
}

const CONTENT_BY_ID = {
  'article-1': dummyArticleContent,
  'video-1': dummyVideoContent,
};

export function useContent(id) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setContent(CONTENT_BY_ID[id] || null);
    setLoading(false);
    setError(null);
  }, [id]);

  return { content, loading, error, refetch: useCallback(() => {}, [id]) };
}

export function useComments(params = {}) {
  const [comments, setComments] = useState(dummyTanggapan);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setComments(dummyTanggapan);
    setLoading(false);
    setError(null);
  }, []);

  return { comments, loading, error, refetch: useCallback(() => {}, []) };
}

export function useChannels(params = {}) {
  const [channels, setChannels] = useState(dummySaluran);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setChannels(dummySaluran);
    setLoading(false);
    setError(null);
  }, []);

  return { channels, loading, error, refetch: useCallback(() => {}, []) };
}

export function useMessages(params = {}) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setMessages([]);
    setLoading(false);
    setError(null);
  }, []);

  return { messages, loading, error, refetch: useCallback(() => {}, []) };
}

export function useCheckEmail() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const checkEmail = useCallback(async () => null, []);
  return { checkEmail, loading, error };
}

export function useRequestOtp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const requestOtp = useCallback(async () => null, []);
  return { requestOtp, loading, error };
}

export function useVerifyOtp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const verifyOtp = useCallback(async () => null, []);
  return { verifyOtp, loading, error };
}

export function useCompleteRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const completeRegister = useCallback(async () => null, []);
  return { completeRegister, loading, error };
}
