import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-bg-main max-w-md mx-auto">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-bg-main/80 backdrop-blur-md z-10">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-slate-900">arrow_back_ios</span>
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">关于我们</h2>
      </div>

      <div className="flex p-6">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div className="bg-primary/10 rounded-xl p-6 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-primary text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>pets</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-2xl font-bold leading-tight tracking-tight text-center">宠爱领养</p>
              <p className="text-primary font-medium text-sm mt-1">版本 v1.2.0</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-primary/10">
          <h3 className="text-lg font-bold leading-tight tracking-tight mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">favorite</span>
            我们的使命
          </h3>
          <p className="text-slate-600 text-base leading-relaxed">
            致力于为每一只流浪小动物找到温暖的家，通过建立透明、互信的领养平台，保障动物福祉，让爱不再流浪。我们相信每一个生命都值得被温柔以待。
          </p>
        </div>
      </div>

      <div className="mt-4 px-4 flex flex-col gap-1">
        <MenuItem icon="language" label="官方网站" />
        <MenuItem icon="description" label="用户协议" />
        <MenuItem icon="shield" label="隐私政策" />
        <MenuItem icon="update" label="检查更新" hasUpdate />
      </div>

      <div className="mt-auto py-10 flex flex-col items-center gap-2 opacity-60">
        <p className="text-xs">© 2024 宠爱领养团队 版权所有</p>
        <p className="text-xs">让每一份领养都充满信任</p>
      </div>
    </div>
  );
};

const MenuItem = ({ icon, label, hasUpdate }: { icon: string; label: string; hasUpdate?: boolean }) => (
  <div className="flex items-center gap-4 bg-white px-5 py-4 rounded-xl justify-between hover:bg-primary/5 transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary/70">{icon}</span>
      <p className="text-base font-medium">{label}</p>
    </div>
    <div className="flex items-center gap-2">
      {hasUpdate && <span className="inline-block size-2 rounded-full bg-red-500"></span>}
      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">chevron_right</span>
    </div>
  </div>
);

export default AboutUs;
