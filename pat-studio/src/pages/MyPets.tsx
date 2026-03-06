import React from 'react';
import { useNavigate } from 'react-router-dom';
import { api, MyPet } from '../lib/api';
import { useApi } from '../hooks/useApi';

const MyPets: React.FC = () => {
  const navigate = useNavigate();
  const { data: pets, loading } = useApi<MyPet[]>(() => api.myPets.list(), []);

  return (
    <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden border-x border-primary/10 bg-[#f8f7f6]">
      <header className="sticky top-0 z-50 flex items-center bg-[#f8f7f6]/80 backdrop-blur-md px-4 py-4 justify-between border-b border-primary/10">
        <button 
          onClick={() => navigate(-1)}
          className="text-slate-900 flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">我的宠物</h1>
      </header>

      <main className="flex-1 overflow-y-auto pb-8">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
          </div>
        ) : (pets || []).length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <span className="material-symbols-outlined text-5xl mb-4">pets</span>
            <p className="text-lg font-medium">暂无宠物记录</p>
          </div>
        ) : (
          (pets || []).map((pet) => (
            <div key={pet.id} className="p-4 @container">
              <div className="flex flex-col items-stretch justify-start rounded-xl overflow-hidden shadow-sm border border-primary/5 bg-white">
                <div 
                  className="w-full aspect-video bg-cover bg-center" 
                  style={{ backgroundImage: `url("${pet.image}")` }}
                ></div>
                <div className="flex w-full flex-col gap-4 p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">{pet.name} <span className="text-sm font-normal text-slate-500">({pet.breed})</span></h2>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <span className="material-symbols-outlined text-xs text-primary">calendar_today</span>
                          领养日期：{pet.date}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <span className="material-symbols-outlined text-xs text-primary">health_metrics</span>
                          健康状态：{pet.status}
                        </div>
                      </div>
                    </div>
                    <button className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-semibold">
                      已实名认证
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 cursor-pointer items-center justify-center rounded-xl h-11 bg-primary text-slate-900 text-sm font-bold shadow-sm active:scale-95 transition-transform">
                      <span>成长记录</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-xl h-11 border border-primary/30 bg-primary/5 text-primary text-sm font-bold active:scale-95 transition-transform">
                      <span className="material-symbols-outlined text-sm">add_a_photo</span>
                      <span>发布动态</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
        <div className="px-4 py-2">
          <button className="w-full flex items-center justify-center gap-2 rounded-xl h-16 border-2 border-dashed border-primary/30 text-primary font-medium hover:bg-primary/5 transition-colors">
            <span className="material-symbols-outlined">add_circle</span>
            <span>添加已领养宠物</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default MyPets;
