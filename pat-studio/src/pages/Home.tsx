import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, Pet } from '../lib/api';
import { useApi } from '../hooks/useApi';
import BottomNav from '../components/BottomNav';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const { data: pets, loading } = useApi<Pet[]>(() => api.pets.list(search), [search]);

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-[#f8f7f6] pb-20">
      <header className="flex items-center px-4 pt-6 pb-2 justify-between sticky top-0 bg-[#f8f7f6]/80 backdrop-blur-md z-50">
        <div className="flex size-10 shrink-0 items-center">
          <div className="bg-primary/20 flex items-center justify-center rounded-full size-10">
            <span className="material-symbols-outlined text-primary">pets</span>
          </div>
        </div>
        <h1 className="text-slate-900 text-xl font-bold leading-tight tracking-tight flex-1 ml-3">爱宠领养</h1>
        <div className="flex gap-2">
          <button className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>notifications</span>
          </button>
        </div>
      </header>

      <div className="px-4 py-3">
        <div className="flex w-full items-stretch rounded-xl h-12 bg-slate-100 border-none">
          <div className="text-slate-400 flex items-center justify-center pl-4">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            className="flex w-full border-none bg-transparent focus:ring-0 text-slate-900 placeholder:text-slate-400 px-3 text-base font-normal"
            placeholder="搜索品种、颜色或地区"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="text-primary flex items-center justify-center pr-4">
            <span className="material-symbols-outlined">tune</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="relative h-44 w-full rounded-2xl overflow-hidden shadow-lg group">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), transparent), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDc4nXsX9RZ_cFY_7bUwN3loY3M3o1v645DJK6G640HwZRpj7wf8KgYKyOSfIBXFTYS34hoc5jRCn2EqjUzpHgcu2Xe9-d9GtLXbyHQVwf3chyGOd857EixtqQiEvMS6KjVP6Vo_oe-MmOHsTXbgJ8d0ghh1qADCLhLuw8DeLdY6PC-teS3QTQ9O8gtsRHE8tOIxlb1bMMp3eWfzdmKNLH5aTlWDU0NduB-WOSqeccOxNh_i304rvQyUWkCm-zBAKgeoBn0qfudiaw1')`,
            }}
          ></div>
          <div className="absolute inset-0 flex flex-col justify-end p-5">
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full w-fit mb-2 uppercase tracking-wider">领养故事</span>
            <h2 className="text-white text-2xl font-bold leading-tight">温暖瞬间：<br />那些被领养的毛孩子</h2>
            <p className="text-white/80 text-xs mt-1">查看 1,200+ 成功的领养案例</p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 pb-2 flex justify-between items-end">
        <h3 className="text-lg font-bold text-slate-900">待领养的宝贝</h3>
        <button className="text-primary text-sm font-semibold">查看全部</button>
      </div>

      <div className="px-4 pb-4">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {(pets || []).map((pet) => (
              <div
                key={pet.id}
                onClick={() => navigate(`/pet/${pet.id}`)}
                className="rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-100 cursor-pointer"
              >
                <div
                  className="relative h-48 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${pet.image || pet.images?.[0]}')` }}
                >
                  <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-sm">
                    <span className="material-symbols-outlined text-red-500" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined" style={{ fontSize: '10px' }}>location_on</span>
                    {pet.distance}
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-slate-900">{pet.name}</h4>
                    <span className={`material-symbols-outlined ${pet.gender === '公' ? 'text-blue-400' : 'text-pink-400'}`} style={{ fontSize: '16px' }}>
                      {pet.gender === '公' ? 'male' : 'female'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{pet.breed} · {pet.age}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
