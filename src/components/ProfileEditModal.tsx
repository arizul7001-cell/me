import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Save, User, Sparkles } from 'lucide-react';

interface ProfileEditModalProps {
  profile: UserProfile;
  onSave: (updated: UserProfile) => void;
  onClose: () => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({ profile, onSave, onClose }) => {
  const [formData, setFormData] = useState<UserProfile>({ ...profile });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#120f14] border border-white/20 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-rose-600 rounded-lg text-white">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">ХУВИЙН МЭДЭЭЛЭЛ ЗАСАХ</h3>
              <p className="text-[10px] text-gray-400">Брэндийн нэр ба контентыг өөртөө тааруулах</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-lg bg-white/5 border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 pr-2">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-300 uppercase font-heading">Лого / Брэнд Нэр</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-300 uppercase font-heading">Бүтэн Нэр</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-300 uppercase font-heading">Цол / Мэргэжил</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-300 uppercase font-heading">Нас</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 uppercase font-heading">Уриа Үг (Slogan)</label>
            <input
              type="text"
              value={formData.slogan}
              onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 uppercase font-heading">Дэд өгүүлбэр (Hero subtitle)</label>
            <textarea
              rows={2}
              value={formData.subSlogan}
              onChange={(e) => setFormData({ ...formData, subSlogan: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500 resize-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 uppercase font-heading">Товч танилцуулга (Bio)</label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500 resize-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 uppercase font-heading">Хобби (Таслалаар тусгаарлах)</label>
            <input
              type="text"
              value={formData.hobbies.join(', ')}
              onChange={(e) => setFormData({ ...formData, hobbies: e.target.value.split(',').map(s => s.trim()) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 uppercase font-heading">Дуртай дуу / хамтлаг</label>
            <input
              type="text"
              value={formData.favoriteMusic.join(', ')}
              onChange={(e) => setFormData({ ...formData, favoriteMusic: e.target.value.split(',').map(s => s.trim()) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-300 uppercase font-heading">Дуртай кино & аниме</label>
            <input
              type="text"
              value={formData.favoriteMoviesAnime.join(', ')}
              onChange={(e) => setFormData({ ...formData, favoriteMoviesAnime: e.target.value.split(',').map(s => s.trim()) })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white text-xs outline-none focus:border-rose-500"
            />
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase font-heading"
            >
              ЦУЦЛАХ
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase font-heading flex items-center gap-2 shadow-lg shadow-rose-950/50"
            >
              <Save className="w-4 h-4" />
              <span>ХАДГАЛАХ</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
