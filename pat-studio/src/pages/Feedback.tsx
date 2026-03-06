import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

const Feedback: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ type: '', content: '', contact: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!form.type || !form.content) {
      alert('请填写反馈类型和详情');
      return;
    }
    setSubmitting(true);
    try {
      await api.feedback.create(form);
      setSubmitted(true);
      setTimeout(() => navigate(-1), 1500);
    } catch (err: any) {
      alert('提交失败：' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-bg-main max-w-md mx-auto">
        <span className="material-symbols-outlined text-primary text-6xl mb-4">check_circle</span>
        <p className="text-xl font-bold text-slate-900">感谢您的反馈！</p>
        <p className="text-slate-500 text-sm mt-2">我们将尽快处理</p>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-bg-main shadow-xl">
      <header className="flex items-center px-4 py-4 sticky top-0 bg-bg-main/80 backdrop-blur-md z-10 border-b border-primary/10">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
        >
          <span className="material-symbols-outlined text-slate-900">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold mr-10">意见反馈</h1>
      </header>

      <main className="flex-1 px-4 py-6 space-y-6">
        <section className="space-y-2">
          <label className="block text-base font-semibold text-slate-900">
            反馈类型 <span className="text-primary">*</span>
          </label>
          <div className="relative">
            <select 
              className="w-full rounded-xl border-primary/20 bg-white text-slate-900 focus:border-primary focus:ring-primary h-14 px-4 text-base appearance-none"
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            >
              <option disabled value="">请选择反馈类型</option>
              <option value="problem">功能异常/报错</option>
              <option value="suggestion">产品建议</option>
              <option value="other">其他问题</option>
            </select>
            <span className="material-symbols-outlined absolute right-4 top-4 text-primary pointer-events-none">expand_more</span>
          </div>
        </section>

        <section className="space-y-2">
          <label className="block text-base font-semibold text-slate-900">
            反馈详情 <span className="text-primary">*</span>
          </label>
          <textarea 
            className="w-full rounded-xl border-primary/20 bg-white text-slate-900 focus:border-primary focus:ring-primary min-h-[160px] p-4 text-base placeholder:text-slate-400 resize-none transition-all" 
            placeholder="请详细描述您遇到的问题或宝贵建议，这将帮助我们为您提供更好的领养体验..."
            value={form.content}
            onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
          ></textarea>
        </section>

        <section className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="block text-base font-semibold text-slate-900">上传图片</label>
            <span className="text-sm text-slate-500">最多4张 (0/4)</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button className="aspect-square flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-primary text-3xl">add_photo_alternate</span>
              <span className="text-xs text-primary font-medium mt-1">添加图片</span>
            </button>
            <div className="aspect-square rounded-xl bg-slate-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-300 text-3xl">image</span>
            </div>
            <div className="aspect-square rounded-xl bg-slate-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-300 text-3xl">image</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 flex items-start gap-1">
            <span className="material-symbols-outlined text-[14px] mt-0.5">info</span>
            上传截图有助于我们更快定位并解决问题
          </p>
        </section>

        <section className="space-y-2">
          <label className="block text-base font-semibold text-slate-900">
            联系方式 <span className="text-xs font-normal text-slate-500">(选填)</span>
          </label>
          <input 
            className="w-full rounded-xl border-primary/20 bg-white text-slate-900 focus:border-primary focus:ring-primary h-14 px-4 text-base transition-all" 
            placeholder="邮箱或手机号" 
            type="text"
            value={form.contact}
            onChange={(e) => setForm((p) => ({ ...p, contact: e.target.value }))}
          />
        </section>
      </main>

      <footer className="p-4 bg-bg-main border-t border-primary/5 sticky bottom-0">
        <button 
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full h-14 bg-primary text-white font-bold text-lg rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <span className="material-symbols-outlined">send</span>
          {submitting ? '提交中...' : '提交反馈'}
        </button>
        <p className="text-center text-xs text-slate-400 mt-3 pb-2">
          我们的团队将在1-3个工作日内查看并回复
        </p>
      </footer>
    </div>
  );
};

export default Feedback;
