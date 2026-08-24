import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Globe, ArrowUpRight } from 'lucide-react';

interface ContactSectionProps {
  profile: UserProfile;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Веб Хөгжүүлэлт',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Нэр, имэйл болон саналаа заавал бөглөнө үү!');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: 'Веб Хөгжүүлэлт',
        message: ''
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#0b080b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 space-y-2">
          <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-widest font-heading">
            <span className="w-8 h-px bg-rose-500"></span>
            <span>ШУУД ХОЛБОГДОХ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-heading">
            ХАМТДАА ШИНЭ ЗҮЙЛ БҮТЭЭЕ
          </h2>
          <p className="text-gray-400 text-sm max-w-xl">
            Төслийн санал болон сургалтын талаар лавлах зүйл байвал доорх формоор эсвэл шууд холбогдоорой.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Contact Info & Social Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 space-y-6">
              <h3 className="text-xl font-bold text-white font-heading">Холбоо барих мэдээлэл</h3>
              
              <div className="space-y-4">
                
                {/* Email */}
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-black/50 border border-white/10 hover:border-rose-500/50 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-rose-600/20 text-rose-400 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase">ИМЭЙЛ ХАЯГ</p>
                    <p className="text-sm font-bold text-white">{profile.contact.email}</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${profile.contact.phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-black/50 border border-white/10 hover:border-rose-500/50 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-purple-600/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase">УТАСНЫ НОМЕР</p>
                    <p className="text-sm font-bold text-white">{profile.contact.phone}</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-black/50 border border-white/10">
                  <div className="p-3 rounded-lg bg-amber-600/20 text-amber-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase">БҮРТГЭЛТЭЙ БАЙРШИЛ</p>
                    <p className="text-sm font-bold text-white">{profile.contact.location}</p>
                  </div>
                </div>

              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs font-bold text-gray-400 uppercase font-heading">НИЙГЭМЛЭГ БА СҮЛЖЭЭ</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={profile.contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-rose-600 text-xs font-bold text-white border border-white/10 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-rose-600 text-xs font-bold text-white border border-white/10 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-rose-600 text-xs font-bold text-white border border-white/10 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href={profile.contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-rose-600 text-xs font-bold text-white border border-white/10 transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Telegram</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 shadow-2xl relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 border border-green-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-heading">
                    МЭДЭЭЛЭЛ АМЖИЛТТАЙ ИЛГЭЭГДЛЭЭ!
                  </h3>
                  <p className="text-sm text-gray-300 max-w-md mx-auto">
                    Баярлалаа! Би таны хүсэлтийг хүлээн авлаа. 24 цагийн дотор эргэн холбогдох болно.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-lg bg-rose-600 text-white font-bold text-xs uppercase tracking-wider font-heading hover:bg-rose-500"
                  >
                    ШИНЭ ХҮСЭЛТ ИЛГЭЭХ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-bold text-white font-heading mb-2">
                    Санал / Захиалга илгээх
                  </h3>

                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-rose-950/80 border border-rose-500 text-rose-300 text-xs font-semibold">
                      ⚠️ {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300 uppercase font-heading">
                        Нэр *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Таны нэр"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-rose-500 text-white text-xs outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300 uppercase font-heading">
                        Имэйл *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="example@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-rose-500 text-white text-xs outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300 uppercase font-heading">
                        Утасны дугаар
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+976 9911XXXX"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-rose-500 text-white text-xs outline-none transition-colors"
                      />
                    </div>

                    {/* Service selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300 uppercase font-heading">
                        Үйлчилгээний төрөл
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-rose-500 text-white text-xs outline-none transition-colors"
                      >
                        <option value="Веб Хөгжүүлэлт">Веб Хөгжүүлэлт & UI/UX</option>
                        <option value="Backend Мэдээллийн Систем">Backend & AI Интеграци</option>
                        <option value="Codely Сургалт">Codely Академи Сургалт</option>
                        <option value="Зөвлөгөө ба Бусад">Зөвлөгөө & Бусад</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-300 uppercase font-heading">
                      Дэлгэрэнгүй санал / Зурвас *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Таны төслийн зорилго эсвэл асуултыг бичээрэй..."
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-rose-500 text-white text-xs outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider font-heading transition-all shadow-xl shadow-rose-950/50 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <span>ИЛГЭЭЖ БАЙНА...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>ЗАХИАЛГА ИЛГЭЭХ ↗</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
