import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, Pet } from '../lib/api';
import { useApi } from '../hooks/useApi';

const PetDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: pet, loading } = useApi<Pet>(() => api.pets.get(id!), [id]);
  const [favorited, setFavorited] = useState(false);

  React.useEffect(() => {
    if (id) {
      api.favorites.check(id).then((res) => setFavorited(res.isFavorited));
    }
  }, [id]);

  const handleFavorite = async () => {
    if (!id) return;
    if (favorited) {
      await api.favorites.remove(id);
      setFavorited(false);
    } else {
      await api.favorites.add(id);
      setFavorited(true);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg-main">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!pet) return <div className="flex items-center justify-center min-h-screen bg-bg-main text-slate-500">宠物未找到</div>;

  const allImages = pet.images?.length ? pet.images : (pet.image ? [pet.image] : []);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-bg-main max-w-md mx-auto">
      <div className="sticky top-0 z-30 flex items-center bg-bg-main/80 backdrop-blur-md p-4 justify-between border-b border-primary/10">
        <div 
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm cursor-pointer"
        >
          <span className="material-symbols-outlined text-slate-900">arrow_back</span>
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">宠物详情</h2>
        <div className="flex w-10 items-center justify-end">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm cursor-pointer">
            <span className="material-symbols-outlined text-slate-900">share</span>
          </div>
        </div>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
        <div className="flex items-stretch p-4 gap-3 w-max">
          {allImages.map((img, idx) => (
            <div key={idx} className="snap-center flex h-64 w-[85vw] flex-col gap-4 rounded-xl overflow-hidden shadow-md">
              <div 
                className="w-full h-full bg-center bg-no-repeat bg-cover" 
                style={{ backgroundImage: `url("${img}")` }}
              ></div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{pet.name}</h1>
            <p className="text-primary font-medium mt-1">{pet.breed} | {pet.age} | {pet.gender}</p>
            <div className="flex items-center gap-1 mt-1 text-slate-500 text-sm">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span>{pet.location}</span>
            </div>
          </div>
          <div className="bg-primary/10 px-3 py-1 rounded-full">
            <span className="text-primary text-sm font-bold">{pet.status}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-5 flex-wrap">
          {pet.tags?.map((tag, idx) => (
            <div key={idx} className="flex h-8 items-center justify-center gap-x-1 rounded-lg bg-primary/10 px-3 border border-primary/20">
              <span className="material-symbols-outlined text-primary text-sm">
                {tag === '已疫苗' ? 'verified' : tag === '已驱虫' ? 'bug_report' : 'content_cut'}
              </span>
              <p className="text-primary text-xs font-bold leading-normal">{tag}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="mx-4 my-6 border-slate-200" />

      {pet.story && (
        <div className="px-4 mb-6">
          <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
            关于{pet.name}的故事
          </h3>
          <p className="text-slate-600 leading-relaxed text-sm">{pet.story}</p>
        </div>
      )}

      {pet.requirements && pet.requirements.length > 0 && (
        <div className="px-4 mb-24">
          <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">assignment_turned_in</span>
            领养要求
          </h3>
          <div className="space-y-3">
            {pet.requirements.map((req, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-white rounded-xl border border-slate-100">
                <span className="material-symbols-outlined text-primary">{req.icon}</span>
                <div>
                  <p className="font-bold text-sm">{req.title}</p>
                  <p className="text-xs text-slate-500">{req.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-200 p-4 pb-8 flex items-center gap-4 z-40 max-w-md mx-auto">
        <button onClick={handleFavorite} className="flex flex-col items-center justify-center text-slate-600 min-w-12">
          <span className={`material-symbols-outlined ${favorited ? 'text-red-500' : ''}`} style={favorited ? { fontVariationSettings: "'FILL' 1" } : undefined}>favorite</span>
          <span className="text-[10px] font-medium mt-0.5">{favorited ? '已关注' : '关注'}</span>
        </button>
        <button className="flex flex-col items-center justify-center text-slate-600 min-w-12">
          <span className="material-symbols-outlined">forum</span>
          <span className="text-[10px] font-medium mt-0.5">咨询</span>
        </button>
        <button 
          onClick={() => navigate(`/apply?petId=${pet.id}`)}
          className="flex-1 bg-primary text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform"
        >
          立即申请领养
        </button>
      </div>
    </div>
  );
};

export default PetDetails;
