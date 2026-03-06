import React from 'react';
import { useNavigate } from 'react-router-dom';
import { api, Application } from '../lib/api';
import { useApi } from '../hooks/useApi';

const MyApplications: React.FC = () => {
  const navigate = useNavigate();
  const { data: applications, loading } = useApi<Application[]>(() => api.applications.list(), []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f8f7f6]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  const app = applications?.[0];

  return (
    <div className="relative flex min-h-screen w-full max-w-[430px] mx-auto flex-col bg-[#f8f7f6] shadow-2xl">
      <header className="flex items-center bg-[#f8f7f6]/80 backdrop-blur-md p-4 pb-2 justify-between sticky top-0 z-10">
        <button 
          onClick={() => navigate(-1)}
          className="text-slate-900 flex size-10 items-center justify-center rounded-full hover:bg-slate-200 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">我的申请</h1>
      </header>

      <main className="flex-1 px-4 pb-12">
        {!app ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <span className="material-symbols-outlined text-5xl mb-4">assignment</span>
            <p className="text-lg font-medium">暂无申请记录</p>
            <p className="text-sm mt-1">去首页看看有没有心仪的宝贝吧</p>
          </div>
        ) : (
          <>
            <section className="mt-4 bg-white p-4 rounded-xl border border-primary/10 shadow-sm">
              <div className="flex items-stretch justify-between gap-4">
                <div className="flex flex-col gap-1 flex-[2_2_0px]">
                  <p className="text-primary text-sm font-semibold tracking-wide uppercase">申请领养宠物</p>
                  <h2 className="text-slate-900 text-2xl font-bold">{app.petName}</h2>
                  <p className="text-slate-500 text-sm font-medium">{app.petStatus} · {app.petBreed} · {app.petAge}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                      {app.status}
                    </span>
                    <span className="text-slate-400 text-xs">申请 ID: #{app.id.slice(0, 8)}</span>
                  </div>
                </div>
                {app.petImage && (
                  <div 
                    className="w-24 h-24 bg-center bg-no-repeat bg-cover rounded-xl shadow-inner border border-slate-100" 
                    style={{ backgroundImage: `url("${app.petImage}")` }}
                  ></div>
                )}
              </div>
            </section>

            <h3 className="text-slate-900 text-lg font-bold leading-tight tracking-tight mt-8 mb-4 px-1">申请进度</h3>
            
            <div className="grid grid-cols-[48px_1fr] gap-x-2 px-1">
              <ProgressStep 
                icon="check" title="提交申请" 
                date={new Date(app.createdAt).toLocaleDateString('zh-CN')} 
                status="已完成" 
                desc="您的领养申请已成功提交，志愿者将尽快处理您的资料。" 
                active completed 
              />
              <ProgressStep 
                icon="pending" title="资料审核" 
                date="预计 1-3 工作日" 
                status={app.step >= 2 ? '审核中' : '待开启'}
                desc="工作人员正在仔细评估您的家庭环境和领养资质，请耐心等待。" 
                active={app.step >= 2}
              />
              <ProgressStep 
                icon="event" title="线下见面" 
                status={app.step >= 3 ? '进行中' : '待开启'}
                desc={`审核通过后，我们将为您安排与${app.petName}的第一次亲密接触。`}
                active={app.step >= 3}
              />
              <ProgressStep 
                icon="favorite" title="领养成功" 
                status={app.step >= 4 ? '已完成' : '最终目标'}
                desc={`签订正式领养协议，接${app.petName}回家。`}
                last 
                active={app.step >= 4}
                completed={app.step >= 4}
              />
            </div>

            <div className="mt-12 p-4 bg-primary/5 rounded-xl border border-dashed border-primary/30 text-center">
              <p className="text-slate-600 text-sm mb-4">有任何疑问吗？我们的志愿者随时为您提供帮助。</p>
              <button className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-xl">support_agent</span>
                联系志愿者
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

const ProgressStep = ({ icon, title, date, status, desc, active, completed, last }: any) => (
  <>
    <div className="flex flex-col items-center">
      <div className={`${completed ? 'bg-primary text-white' : active ? 'bg-primary/20 text-primary border-2 border-primary ring-4 ring-primary/10' : 'bg-slate-100 text-slate-300'} size-8 rounded-full flex items-center justify-center shadow-md`}>
        <span className="material-symbols-outlined text-sm">{icon}</span>
      </div>
      {!last && <div className={`w-[2px] ${completed ? 'bg-primary' : 'bg-slate-200'} h-12`}></div>}
    </div>
    <div className={`flex flex-col pb-8 ${!active && !completed ? 'opacity-60' : ''}`}>
      <div className="flex items-center justify-between">
        <p className="text-slate-900 text-base font-bold">{title}</p>
        {date && <span className="text-slate-400 text-xs font-medium">{date}</span>}
      </div>
      <p className="text-primary text-sm font-medium mt-1">{status}</p>
      <p className="text-slate-500 text-sm mt-1 leading-relaxed">{desc}</p>
    </div>
  </>
);

export default MyApplications;
