'use client';

import { useCallback, useEffect, useState } from 'react';
import { professionalApi } from '@/lib/api';
import BoldConnected18 from '@icons/pages/BoldConnected18';
import FooterLinks from '@/app/FooterPage/Footer';

const normalizeProfessional = (item) => ({
  id: item.id,
  name: item.name ?? item.displayName ?? item.fullName ?? '',
  username: item.username ?? item.handle ?? '',
  avatar: item.avatar ?? item.avatarUrl ?? item.profilePicture ?? item.photo ?? '',
  category: item.category ?? item.topic ?? item.specialty ?? '',
  isFollowing: item.isFollowing ?? false,
});

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [following, setFollowing] = useState({});

  const fetchProfessionals = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await professionalApi.list();
      const data = response.data || response || [];
      setUsers(Array.isArray(data) ? data.map(normalizeProfessional) : []);
    } catch (err) {
      setError(err.message || 'Gagal memuat profesional');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfessionals();
  }, [fetchProfessionals]);

  const handleToggle = (id) => {
    setFollowing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (loading) {
    return (
      <div className="hidden lg:block w-80 ml-28 mr-14">
        <div className="space-y-5">
          <p className="text-caption text-secondary">Memuat profesional...</p>
        </div>
        <FooterLinks />
      </div>
    );
  }

  if (error) {
    return (
      <div className="hidden lg:block w-80 ml-28 mr-14">
        <div className="space-y-5">
          <p className="text-caption text-error">
            {error || 'Terjadi kesalahan pada server'}
          </p>
        </div>
        <FooterLinks />
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="hidden lg:block w-80 ml-28 mr-14">
        <div className="space-y-5">
          <p className="text-caption text-secondary">
            Belum ada profesional terkoneksi
          </p>
        </div>
        <FooterLinks />
      </div>
    );
  }

  return (
    <div className="hidden lg:block w-80 ml-28 mr-14">
      <div className="space-y-5">
        {users.map((user) => {
          const isFollowing = !!following[user.id];
          return (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-body-sm font-medium text-primary">
                    {user.name}
                  </p>
                  <div className="flex items-center gap-1 text-caption text-secondary">
                    <span>{user.username}</span>
                    <span>{user.category}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleToggle(user.id)}
                className={`w-9 h-9 radius-8 flex items-center justify-center transition-colors ${
                  isFollowing
                    ? 'bg-tertiary hover:bg-secondary'
                    : 'bg-secondary hover:bg-tertiary'
                }`}
                aria-label={isFollowing ? 'Batalkan koneksi' : 'Terhubung'}
              >
                <BoldConnected18 className="w-5 h-5" />
              </button>
            </div>
          );
        })}
      </div>
      <FooterLinks />
    </div>
  );
}
