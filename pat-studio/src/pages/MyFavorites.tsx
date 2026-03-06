import React from 'react';
import { useNavigate } from 'react-router-dom';
import { api, Favorite } from '../lib/api';
import { useApi } from '../hooks/useApi';

const MyFavorites: React.FC = () => {
  const navigate = useNavigate();
  const { data: favorites, loading, setData: setFavorites } = useApi<Favorite[]>(() => api.favorites.list(), []);
  const [activeTab, setActiveTab] = React.useState('待领养');

  const handleRemoveFavorite = async (petId: string) => {
    try {
      await api.favorites.remove(petId);
      setFavorites((prev) => (prev || []).filter((f) => f.id !== petId));
    } catch (err) {
      console.error('Remove favorite failed:', err);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto shadow-2xl bg-[#f8f7f6]">
      <header className="sticky top-0 z-10 flex items-center bg-[#f8f7f6]/80 backdrop-blur-md p-4 justify-between border-b border-primary/10">
        <div 
          onClick={() => navigate(-1)}
          className="text-slate-900 flex size-10 shrink-0 items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </div>
        <h1 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center">我的收藏</h1>
        <div className="size-10"></div>
      </header>

      <nav className="sticky top-[61px] z-10 bg-[#f8f7f6] pb-2">
        <div className="flex border-b border-primary/10 px-4 gap-8">
          {['待领养', '已领养', '领养机构'].map((tab) => (
            <TabItem key={tab} label={tab} active={activeTab === tab} onClick={() => setActiveTab(tab)} />
          ))}
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto p-4 space-y-4 pb-10">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
          </div>
        ) : (favorites || []).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <span className="material-symbols-outlined text-5xl mb-4">favorite</span>
            <p className="text-lg font-medium">暂无收藏</p>
          </div>
        ) : (
          (favorites || []).map((pet) => (
            <div key={pet.id} className="flex items-stretch justify-between gap-4 rounded-xl bg-white p-4 shadow-sm border border-primary/5">
              <div className="flex flex-[2_2_0px] flex-col justify-between py-1">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">{pet.status || '待领养'}</span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="text-slate-500 text-xs">{pet.location}</span>
                  </div>
                  <p className="text-slate-900 text-xl font-bold leading-tight mt-1">{pet.name}</p>
                  <p className="text-slate-600 text-sm font-normal">{pet.breed} · {pet.age} · {pet.gender}</p>
                </div>
                <button 
                  onClick={() => handleRemoveFavorite(pet.id)}
                  className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors w-fit mt-4 group"
                >
                  <span className="material-symbols-outlined material-symbols-fill text-[18px] mr-2 transition-transform group-active:scale-90">heart_broken</span>
                  <span className="text-sm font-semibold">取消收藏</span>
                </button>
              </div>
              <div 
                className="w-32 h-32 bg-center bg-no-repeat bg-cover rounded-xl flex-shrink-0" 
                style={{ backgroundImage: `url("${pet.image}")` }}
              ></div>
            </div>
          ))
        )}
        {!loading && (favorites || []).length > 0 && (
          <div className="py-8 text-center text-slate-400 text-sm">
            没有更多收藏了
          </div>
        )}
      </main>
    </div>
  );
};

const TabItem = ({ label, active, onClick, ...rest }: { label: string; active?: boolean; onClick?: () => void; [key: string]: any }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${active ? 'border-primary text-slate-900' : 'border-transparent text-slate-500'}`}>
    <p className={`text-sm ${active ? 'font-bold' : 'font-medium'} leading-normal tracking-wide`}>{label}</p>
  </button>
);

export default MyFavorites;
