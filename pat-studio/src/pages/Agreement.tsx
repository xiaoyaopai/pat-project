import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

const Agreement: React.FC = () => {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSign = async () => {
    if (!agreed) {
      alert('请先阅读并同意领养协议');
      return;
    }
    setSubmitting(true);
    try {
      await api.agreements.create({ agreed: true, signatureData: 'digital-signature' });
      alert('协议签署成功！');
      navigate(-1);
    } catch (err: any) {
      alert('签署失败：' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative mx-auto flex h-full min-h-screen max-w-[430px] flex-col overflow-x-hidden shadow-xl bg-[#f8f7f6]">
      <header className="sticky top-0 z-50 flex items-center bg-[#f8f7f6]/90 backdrop-blur-md px-4 py-4 border-b border-primary/10">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-start text-slate-900 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </div>
        <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-tight pr-10">领养协议</h1>
      </header>

      <main className="flex-1 px-4 py-6 overflow-y-auto">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-primary/5">
          <h2 className="text-2xl font-bold leading-tight text-center mb-8 text-slate-900">宠物领养法律协议</h2>
          <div className="space-y-8">
            <Section title="一、领养人的责任">
              领养人承诺为宠物提供适宜的居住环境、充足的食物和必要的医疗护理。领养人必须保证宠物不受到任何形式的虐待，并根据当地法律法规定期接种疫苗并进行驱虫。
            </Section>
            <Section title="二、禁止弃养政策">
              领养人同意在任何情况下不得随意丢弃宠物。如果领养人无法继续抚养宠物，必须第一时间联系原送养机构或个人，协商退还事宜或寻找新的合格领养人。
            </Section>
            <Section title="三、后期随访协议">
              领养人同意在领养后的前六个月内，配合送养方进行定期随访（包括但不限于照片、视频或上门访问），以确保宠物的健康状况及适应情况。
            </Section>
            <Section title="四、法律效力">
              本协议自双方电子签名之日起生效。任何违反本协议约定的行为，送养方有权通过法律途径收回宠物并追究相关责任。
            </Section>
          </div>

          <div className="mt-12 pt-8 border-t border-dashed border-primary/20">
            <p className="text-sm font-semibold mb-4 text-slate-500">电子签名 (Digital Signature)</p>
            <div className="relative h-40 w-full rounded-lg bg-primary/5 border-2 border-dashed border-primary/20 flex items-center justify-center group">
              <div className="flex flex-col items-center gap-2 text-primary/40 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-4xl">edit</span>
                <span className="text-xs">点击此处手动签名</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 px-2">
          <input 
            className="mt-1 size-5 rounded border-primary/30 text-primary focus:ring-primary" 
            id="agree" 
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <label className="text-xs text-slate-500 leading-tight" htmlFor="agree">
            我已阅读并理解上述所有条款，我承诺将像对待家人一样爱护领养的宠物，并承担相应的法律责任。
          </label>
        </div>
      </main>

      <footer className="p-4 bg-[#f8f7f6] border-t border-primary/10">
        <button 
          onClick={handleSign}
          disabled={!agreed || submitting}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          {submitting ? '签署中...' : '确认并同意领养协议'}
        </button>
        <p className="text-center text-[10px] text-slate-400 mt-3">
          此协议受当地动物保护法保护
        </p>
      </footer>
    </div>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section>
    <h3 className="text-lg font-bold leading-tight flex items-center gap-2 mb-3 text-primary">
      {title}
    </h3>
    <p className="text-slate-600 text-sm leading-relaxed">
      {children}
    </p>
  </section>
);

export default Agreement;
