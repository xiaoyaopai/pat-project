import React from 'react';
import { useNavigate } from 'react-router-dom';
import { api, UserProfile } from '../lib/api';
import { useApi } from '../hooks/useApi';
import BottomNav from '../components/BottomNav';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { data: user, loading } = useApi<UserProfile>(() => api.users.profile(), []);

  if (loading || !user) {
    return (
      <div className="bg-bg-main min-h-screen max-w-md mx-auto flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="bg-bg-main font-display text-slate-900 min-h-screen max-w-md mx-auto relative">
      <div className="sticky top-0 z-10 flex items-center bg-bg-main/80 backdrop-blur-md p-4 justify-between border-b border-primary/10">
        <div className="text-slate-900 flex size-10 shrink-0 items-center justify-center">
          <span className="material-symbols-outlined text-2xl">settings</span>
        </div>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center">个人中心</h2>
        <div className="flex size-10 items-center justify-end">
          <button className="flex items-center justify-center text-slate-900">
            <span className="material-symbols-outlined text-2xl">notifications</span>
          </button>
        </div>
      </div>

      <main className="pb-24">
        <div className="p-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-primary/5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-20 w-20 border-2 border-primary/20" 
                  style={{ backgroundImage: `url("${user.avatar}")` }}
                ></div>
                <div className="absolute -bottom-1 -right-1 bg-primary text-white rounded-full p-1 flex items-center justify-center border-2 border-white">
                  <span className="material-symbols-outlined text-[14px] material-symbols-fill">verified</span>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <p className="text-slate-900 text-xl font-bold">{user.name}</p>
                  <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">{user.role}</span>
                </div>
                <p className="text-slate-500 text-sm mt-1 font-normal">{user.title} · ID: {user.id}</p>
              </div>
            </div>

            <div className="flex mt-6 pt-6 border-t border-slate-100">
              <StatItem value={user.stats.likes} label="获赞" />
              <StatItem value={user.stats.followers} label="粉丝" />
              <StatItem value={user.stats.moments} label="动态" last />
            </div>
          </div>
        </div>

        <div className="px-4 py-2">
          <h3 className="text-slate-900 text-md font-bold mb-3 px-1">领养管理</h3>
          <div className="grid grid-cols-4 gap-2">
            <AdoptionLink icon="assignment" label="我的申请" to="/my-applications" />
            <AdoptionLink icon="favorite" label="我的收藏" to="/my-favorites" />
            <AdoptionLink icon="pets" label="我的宠物" to="/my-pets" />
            <AdoptionLink icon="gavel" label="领养协议" to="/agreement" />
          </div>
        </div>

        <div className="px-4 py-6">
          <div className="bg-white rounded-xl overflow-hidden border border-primary/5">
            <MenuItem icon="badge" label="实名认证" badge="已认证" />
            <MenuItem icon="contact_support" label="意见反馈" to="/feedback" />
            <MenuItem icon="info" label="关于我们" to="/about" />
            <MenuItem icon="share" label="分享给好友" last />
          </div>
        </div>

        <div className="px-4 pt-2">
          <button className="w-full py-4 rounded-xl border border-red-200 text-red-500 font-bold bg-white">退出登录</button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

const StatItem = ({ value, label, last }: { value: number; label: string; last?: boolean }) => (
  <div className={`flex-1 flex flex-col items-center ${!last ? 'border-r border-slate-100' : ''}`}>
    <p className="text-slate-900 text-xl font-bold">{value}</p>
    <p className="text-slate-500 text-xs mt-1">{label}</p>
  </div>
);

const AdoptionLink = ({ icon, label, to }: { icon: string; label: string; to: string }) => {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => navigate(to)}
      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-primary/5"
    >
      <div className="bg-primary/10 text-primary p-2 rounded-lg">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <p className="text-slate-700 text-xs font-medium">{label}</p>
    </button>
  );
};

const MenuItem = ({ icon, label, badge, to, last }: { icon: string; label: string; badge?: string; to?: string; last?: boolean }) => {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => to && navigate(to)}
      className={`flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors ${!last ? 'border-b border-slate-50' : ''} cursor-pointer`}
    >
      <span className="material-symbols-outlined text-primary">{icon}</span>
      <span className="flex-1 text-slate-800 font-medium">{label}</span>
      <div className="flex items-center gap-2">
        {badge && <span className="text-emerald-500 text-xs font-medium">{badge}</span>}
        <span className="material-symbols-outlined text-slate-400 text-lg">chevron_right</span>
      </div>
    </div>
  );
};

export default Profile;
