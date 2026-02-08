"use client";

import React, { useState } from 'react';
import Link from 'next/link'; // Thay thế react-router-dom
import { submitPilot } from '../actions';
import { 
  Sparkles, MapPin, Star, CheckCircle2, 
  Instagram, Linkedin, Database, RefreshCw, ShieldCheck, Zap, 
  Building2, User, ChevronRight, Quote, Info, ExternalLink,
  Shield, BarChart3, Clock, Heart, MessageCircle,
  Users, Loader2, Mail
} from 'lucide-react';


// Tạm thời comment các service chưa có để tránh lỗi build
// import { analyzeNailStyle } from '../services/geminiService';
// import { LoadingState } from './types';

export default function SalonOwnerPage() {
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    salonName: '',
    postcode: '',
    ownerName: '',
    phone: '',
    email: '',
    currentTool: '',
    consentEmail: false,
    consentSMS: false
  });

 const handlePilotSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    // GỌI SERVER ACTION THẬT (Thay vì setTimeout)
    const result = await submitPilot(formData);

    if (result.success) {
      setSubscribed(true);
    }
  } catch (error) {
    alert("Có lỗi xảy ra, vui lòng thử lại!");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    // Đã đổi selection:bg-brand-500 thành yellow-500 để khớp config
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans overflow-x-hidden selection:bg-yellow-500 selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-black/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Dùng Link của Next.js */}
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              {/* Đổi gradient từ brand sang yellow */}
              <span className="text-2xl font-serif italic font-bold bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">
                Maracafi
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-yellow-400 transition-colors">Về chúng tôi</a>
              <a href="#why-us" className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-yellow-400 transition-colors">Ưu điểm</a>
              <a href="#results" className="text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-yellow-400 transition-colors">Kết quả</a>
              <button 
                onClick={() => document.getElementById('join-pilot')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-yellow-500 text-black px-6 py-2 rounded-none border border-yellow-400 text-xs font-bold uppercase tracking-wider hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)]"
              >
                Tham gia Pilot
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 px-4 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-neutral-950/50 to-neutral-950 -z-10"></div>
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/5 mb-8">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-200">Giải pháp Tăng trưởng cho Nails tại Vương Quốc Anh</span>
          </div>
          <h1 className="font-serif text-5xl lg:text-7xl font-medium leading-[1.1] mb-8 text-white tracking-tight max-w-5xl mx-auto">
            Lắp Đầy Lịch Trống <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 italic">Bằng Trí Tuệ Nhân Tạo</span>
          </h1>
          <p className="text-lg lg:text-xl text-neutral-400 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Maracafi giúp chủ tiệm Nail người Việt tại Anh làm chủ dữ liệu khách hàng và tự động hóa quy trình nhắc lịch qua SMS/WhatsApp - đơn giản, bảo mật, hiệu quả.
          </p>
          <button 
             onClick={() => document.getElementById('join-pilot')?.scrollIntoView({ behavior: 'smooth' })}
             className="px-10 py-5 bg-yellow-500 text-black font-bold uppercase tracking-wider hover:bg-yellow-400 transition-all shadow-[0_0_30px_rgba(212,175,55,0.2)]"
          >
            Đăng ký Pilot Miễn Phí
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-neutral-950 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl"></div>
            <h2 className="font-serif text-4xl mb-8 text-white relative z-10">Sứ mệnh của Maracafi</h2>
            <div className="space-y-6 text-neutral-400 leading-relaxed font-light text-lg">
              <p>
                Maracafi là nền tảng tiên phong trong việc ứng dụng AI để tối ưu hóa doanh thu cho cộng đồng tiệm Nails người Việt tại Vương quốc Anh. Sứ mệnh của chúng tôi là trao quyền cho các chủ tiệm sở hữu và khai thác tối đa nguồn dữ liệu khách hàng của chính mình, thay vì phụ thuộc hoàn toàn vào các nền tảng trung gian đắt đỏ.
              </p>
              <p>
                Chúng tôi tin rằng mỗi tiệm Nails xứng đáng có một hệ thống chuyên nghiệp và bảo mật theo tiêu chuẩn Anh Quốc. Với Maracafi, việc giữ chân khách hàng không còn là gánh nặng thủ công; hệ thống tự động hóa quá trình chăm sóc qua SMS/WhatsApp, giúp lắp đầy lịch trống vào mùa thấp điểm và xây dựng cộng đồng khách hàng trung thành bền vững.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-8 bg-neutral-900 border border-white/5 rounded-2xl flex flex-col items-center text-center">
              <Database className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-white font-bold mb-2">Chủ quyền dữ liệu</h3>
              <p className="text-xs text-neutral-500">Bạn sở hữu 100% danh sách khách hàng của mình.</p>
            </div>
            <div className="p-8 bg-neutral-900 border border-white/5 rounded-2xl flex flex-col items-center text-center mt-8">
              <ShieldCheck className="w-10 h-10 text-yellow-500 mb-4" />
              <h3 className="text-white font-bold mb-2">Chuẩn GDPR</h3>
              <p className="text-xs text-neutral-500">Tuân thủ nghiêm ngặt luật bảo mật dữ liệu UK.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Maracafi - Bullets */}
      <section id="why-us" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-yellow-500 mb-4 block">Tại sao chọn Maracafi?</span>
            <h2 className="font-serif text-4xl text-white">Lợi thế vượt trội cho doanh nghiệp Việt</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: "Dành riêng cho người Việt", desc: "Giao diện và hỗ trợ kỹ thuật bằng tiếng Việt, thấu hiểu văn hóa kinh doanh của cộng đồng." },
              { icon: MessageCircle, title: "Nhắc lịch Tự động", desc: "Tự động gửi tin nhắn SMS/WhatsApp re-booking sau 14 ngày, đúng thời điểm khách cần làm lại móng." },
              { icon: BarChart3, title: "Tăng doanh thu mùa vắng", desc: "Chủ động gửi ưu đãi đến danh sách khách cũ để lắp đầy lịch trống trong những tháng thấp điểm." },
              { icon: Shield, title: "Bảo mật chuẩn UK", desc: "Hệ thống tuân thủ GDPR & PECR, giúp tiệm vận hành chuyên nghiệp và an tâm về mặt pháp lý." },
              { icon: Users, title: "Không lo mất khách", desc: "Dữ liệu được lưu trữ tập trung. Ngay cả khi thợ nghỉ, bạn vẫn giữ được liên lạc với khách hàng." },
              { icon: Clock, title: "Tiết kiệm thời gian", desc: "Loại bỏ việc ghi chép sổ sách thủ công. AI xử lý việc phân tích và chăm sóc khách hàng thay bạn." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 border border-white/5 bg-neutral-950 hover:border-yellow-500/30 transition-all group">
                <item.icon className="w-8 h-8 text-yellow-500 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold text-white mb-4">{item.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot Results - Metrics Area */}
      <section id="results" className="py-24 bg-neutral-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="glass-card p-12 rounded-3xl border border-yellow-500/20 text-center">
            <h2 className="font-serif text-3xl mb-12 text-white">Kết quả chương trình Pilot (Dự kiến)</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="space-y-2">
                <p className="text-4xl font-bold text-yellow-500">+25%</p>
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Tỷ lệ quay lại</p>
              </div>
              <div className="space-y-2 border-l border-white/10">
                <p className="text-4xl font-bold text-yellow-500">-40%</p>
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Tỷ lệ khách bỏ lịch</p>
              </div>
              <div className="space-y-2 border-l border-white/10">
                <p className="text-4xl font-bold text-yellow-500">100%</p>
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Chủ quyền dữ liệu</p>
              </div>
              <div className="space-y-2 border-l border-white/10">
                <p className="text-4xl font-bold text-yellow-500">+15h</p>
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Tiết kiệm/Tháng</p>
              </div>
            </div>
            <p className="mt-12 text-xs italic text-neutral-600">
              * Đây là các chỉ số mục tiêu cho giai đoạn thử nghiệm. Kết quả thực tế sẽ được cập nhật liên tục.
            </p>
          </div>
        </div>
      </section>

      {/* Main Pilot Form */}
      <section id="join-pilot" className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl mb-4 text-white">Trở thành Tiệm Nail Công Nghệ</h2>
            <p className="text-neutral-500 text-lg">Đăng ký tham gia Pilot để nhận 30 ngày sử dụng miễn phí.</p>
          </div>

          {subscribed ? (
            <div className="bg-yellow-500/10 border border-yellow-500/30 p-12 rounded-2xl text-center backdrop-blur-xl">
              <CheckCircle2 className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
              <h3 className="text-3xl font-serif text-white mb-4">Cảm ơn bạn đã tin tưởng!</h3>
              <p className="text-neutral-300 mb-8 max-w-md mx-auto">Chúng tôi sẽ liên hệ qua WhatsApp trong vòng 24h tới để bắt đầu thiết lập hệ thống cho tiệm của bạn.</p>
            </div>
          ) : (
            <form onSubmit={handlePilotSubmit} className="space-y-8 bg-neutral-950 p-10 border border-white/5 rounded-2xl shadow-2xl">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Tên Tiệm Nail *</label>
                  <input required className="w-full bg-neutral-900 border border-neutral-800 p-4 rounded text-white focus:border-yellow-500 focus:outline-none" value={formData.salonName} onChange={e => setFormData({...formData, salonName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Postcode UK *</label>
                  <input required className="w-full bg-neutral-900 border border-neutral-800 p-4 rounded text-white focus:border-yellow-500 focus:outline-none" value={formData.postcode} onChange={e => setFormData({...formData, postcode: e.target.value})} />
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Họ và Tên *</label>
                  <input required className="w-full bg-neutral-900 border border-neutral-800 p-4 rounded text-white focus:border-yellow-500 focus:outline-none" value={formData.ownerName} onChange={e => setFormData({...formData, ownerName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Số điện thoại *</label>
                  <input required className="w-full bg-neutral-900 border border-neutral-800 p-4 rounded text-white focus:border-yellow-500 focus:outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Email *</label>
                  <input required type="email" className="w-full bg-neutral-900 border border-neutral-800 p-4 rounded text-white focus:border-yellow-500 focus:outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>
              
              <div className="p-6 bg-yellow-500/5 border border-yellow-500/10 rounded-xl space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={formData.consentSMS} onChange={() => setFormData({...formData, consentSMS: !formData.consentSMS})} className="accent-yellow-500" />
                  <span className="text-xs text-neutral-400">Tôi đồng ý để Maracafi liên hệ qua WhatsApp/SMS hỗ trợ kỹ thuật.</span>
                </label>
                <p className="text-[10px] text-neutral-600 leading-tight">Bằng việc đăng ký, bạn xác nhận rằng mình sở hữu dữ liệu khách hàng được cung cấp và cho phép Maracafi xử lý dữ liệu theo Chính sách Bảo mật.</p>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full py-5 bg-yellow-500 text-black font-bold uppercase tracking-[0.2em] hover:bg-yellow-400 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                {isSubmitting ? <Loader2 className="animate-spin" /> : "Xác nhận tham gia Pilot"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <span className="text-2xl font-serif italic font-bold bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">Maracafi</span>
              <p className="text-neutral-500 text-sm max-w-sm font-light">
                Giải pháp quản lý và tăng trưởng tự động dành cho tiệm Nails Việt tại UK. Làm chủ dữ liệu, bứt phá doanh thu.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-neutral-900 border border-white/5 rounded-full hover:border-yellow-500/50 transition-colors"><Instagram className="w-4 h-4" /></a>
                <a href="#" className="p-3 bg-neutral-900 border border-white/5 rounded-full hover:border-yellow-500/50 transition-colors"><Linkedin className="w-4 h-4" /></a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Pháp lý (UK Compliance)</h4>
              <ul className="space-y-4 text-sm text-neutral-500 font-light">
                <li><a href="#" className="hover:text-yellow-500 transition-colors flex items-center gap-2">Chính sách bảo mật <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="#" className="hover:text-yellow-500 transition-colors">Điều khoản dịch vụ</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition-colors">Thông báo Cookie</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition-colors">Quyền của chủ thể dữ liệu</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Liên hệ</h4>
              <ul className="space-y-4 text-sm text-neutral-500 font-light">
                <li className="flex items-center gap-2 italic"><Mail className="w-4 h-4 text-yellow-500" /> support@maracafi.com</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-yellow-500" /> London, United Kingdom</li>
                <li className="pt-4 border-t border-white/5 mt-4">
                   <p className="text-[10px] text-neutral-600 uppercase tracking-widest">Maracafi Ltd</p>
                   <p className="text-[10px] text-neutral-600 uppercase tracking-widest">Company No: [Registration Number]</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-600 text-[10px] uppercase tracking-[0.2em]">© 2024 Maracafi Ltd. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-yellow-500" />
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest">UK Data Protection Registered</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};