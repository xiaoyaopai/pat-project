import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';

const AdoptionForm: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const petId = searchParams.get('petId') || '';

  const [form, setForm] = useState({ name: '', phone: '', city: '', housing: 'owned', experience: '' });
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.city || !form.experience) {
      alert('请填写所有必填项');
      return;
    }
    setSubmitting(true);
    try {
      await api.applications.create({ petId, ...form });
      navigate('/my-applications');
    } catch (err: any) {
      alert('提交失败：' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-bg-main overflow-x-hidden max-w-md mx-auto">
      <div className="flex items-center p-4 pb-2 justify-between">
        <div 
          onClick={() => navigate(-1)}
          className="text-slate-900 flex size-12 shrink-0 items-center justify-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">领养意向申请</h2>
      </div>

      <div className="flex w-full flex-row items-center justify-center gap-3 py-6">
        <div className="h-2.5 w-8 rounded-full bg-primary"></div>
        <div className="h-2.5 w-2.5 rounded-full bg-slate-200"></div>
        <div className="h-2.5 w-2.5 rounded-full bg-slate-200"></div>
      </div>

      <div className="px-6 pb-4">
        <h3 className="text-slate-900 text-2xl font-bold leading-tight pt-2">第一步：个人信息</h3>
        <p className="text-slate-500 text-sm mt-1">请如实填写，这有助于我们为您匹配合适的宠物</p>
      </div>

      <div className="flex flex-col gap-6 px-6 py-4">
        <label className="flex flex-col gap-2">
          <span className="text-slate-900 text-base font-semibold">真实姓名</span>
          <input 
            className="w-full rounded-xl border-slate-200 bg-white text-slate-900 h-14 px-4 text-base focus:ring-primary focus:border-primary" 
            placeholder="请输入您的姓名" 
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-slate-900 text-base font-semibold">手机号码</span>
          <input 
            className="w-full rounded-xl border-slate-200 bg-white text-slate-900 h-14 px-4 text-base focus:ring-primary focus:border-primary" 
            placeholder="请输入联系电话" 
            type="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-slate-900 text-base font-semibold">所在城市</span>
          <div className="relative">
            <select 
              className="w-full rounded-xl border-slate-200 bg-white text-slate-900 h-14 px-4 text-base appearance-none focus:ring-primary focus:border-primary"
              value={form.city}
              onChange={(e) => updateField('city', e.target.value)}
            >
              <option disabled value="">请选择您居住的城市</option>
              <option value="beijing">北京</option>
              <option value="shanghai">上海</option>
              <option value="guangzhou">广州</option>
              <option value="shenzhen">深圳</option>
            </select>
            <span className="material-symbols-outlined absolute right-4 top-4 text-slate-400 pointer-events-none">expand_more</span>
          </div>
        </label>

        <div className="flex flex-col gap-3">
          <span className="text-slate-900 text-base font-semibold">住房情况</span>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => updateField('housing', 'owned')}
              className={`flex items-center justify-center gap-2 h-14 rounded-xl border-2 font-medium ${form.housing === 'owned' ? 'border-primary bg-primary/10 text-primary' : 'border-slate-200 bg-white text-slate-600'}`}
            >
              <span className="material-symbols-outlined text-xl">home</span>
              自有住房
            </button>
            <button 
              onClick={() => updateField('housing', 'rented')}
              className={`flex items-center justify-center gap-2 h-14 rounded-xl border-2 font-medium ${form.housing === 'rented' ? 'border-primary bg-primary/10 text-primary' : 'border-slate-200 bg-white text-slate-600'}`}
            >
              <span className="material-symbols-outlined text-xl">apartment</span>
              租赁住房
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 pb-8">
          <span className="text-slate-900 text-base font-semibold">养宠经验</span>
          <div className="flex flex-col gap-2">
            {[
              { label: '无经验 (新手家长)', value: 'none' },
              { label: '有一定经验 (养过1-2只)', value: 'some' },
              { label: '资深经验 (宠物达人)', value: 'expert' },
            ].map((exp) => (
              <label key={exp.value} className={`flex items-center gap-3 p-4 rounded-xl border bg-white ${form.experience === exp.value ? 'border-primary' : 'border-slate-200'}`}>
                <input 
                  className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" 
                  name="experience" 
                  type="radio"
                  checked={form.experience === exp.value}
                  onChange={() => updateField('experience', exp.value)}
                />
                <span className="text-slate-700 font-medium">{exp.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto p-6 bg-white border-t border-slate-100">
        <button 
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full bg-primary hover:bg-primary/90 text-white text-lg font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {submitting ? '提交中...' : '下一步'}
          {!submitting && <span className="material-symbols-outlined">arrow_forward</span>}
        </button>
        <p className="text-center text-slate-400 text-xs mt-4">提交申请即代表您同意我们的《领养服务协议》</p>
      </div>
      <div className="h-6 bg-[#f8f7f6]"></div>
    </div>
  );
};

export default AdoptionForm;
