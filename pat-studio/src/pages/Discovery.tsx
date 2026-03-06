import React, { useState } from 'react';
import { api, Post } from '../lib/api';
import { useApi } from '../hooks/useApi';
import BottomNav from '../components/BottomNav';

const Discovery: React.FC = () => {
  const { data: posts, loading, setData: setPosts } = useApi<Post[]>(() => api.posts.list(), []);
  const [activeTab, setActiveTab] = useState('精选');

  const handleLike = async (postId: string) => {
    try {
      const result = await api.posts.like(postId);
      setPosts((prev) =>
        (prev || []).map((p) =>
          p.id === postId
            ? { ...p, likes: result.liked ? p.likes + 1 : p.likes - 1 }
            : p
        )
      );
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-[430px] mx-auto bg-bg-main shadow-2xl overflow-x-hidden pb-20">
      <header className="sticky top-0 z-50 bg-bg-main/80 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center p-4 justify-between">
          <div className="text-slate-900 flex size-10 items-center justify-center">
            <span className="material-symbols-outlined text-2xl">search</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center">领养后生活</h2>
          <div className="flex w-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-2xl">notifications</span>
            </button>
          </div>
        </div>
        <div className="flex px-4 gap-8">
          {['精选', '关注', '同城'].map((tab) => (
            <TabItem key={tab} label={tab} active={activeTab === tab} onClick={() => setActiveTab(tab)} />
          ))}
        </div>
      </header>

      <main className="flex flex-col w-full">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
          </div>
        ) : (
          (posts || []).map((post) => (
            <article key={post.id} className="p-4 border-b border-primary/5">
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 ring-2 ring-primary/20" 
                  style={{ backgroundImage: `url("${post.avatar}")` }}
                ></div>
                <div className="flex flex-col">
                  <p className="text-sm font-bold">{post.author}</p>
                  <p className="text-[10px] text-slate-500">{post.time} · {post.location}</p>
                </div>
                <button className="ml-auto px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">关注</button>
              </div>
              <p className="text-sm leading-relaxed mb-3">{post.content}</p>
              
              <div className={`w-full gap-1 overflow-hidden rounded-lg aspect-[3/2] grid ${post.images.length > 1 ? 'grid-cols-[2fr_1fr]' : 'grid-cols-1'}`}>
                <div 
                  className="w-full h-full bg-center bg-no-repeat bg-cover" 
                  style={{ backgroundImage: `url("${post.images[0]}")` }}
                ></div>
                {post.images.length > 1 && (
                  <div className="grid grid-rows-2 gap-1">
                    <div 
                      className="w-full h-full bg-center bg-no-repeat bg-cover" 
                      style={{ backgroundImage: `url("${post.images[1]}")` }}
                    ></div>
                    <div 
                      className="w-full h-full bg-center bg-no-repeat bg-cover flex items-center justify-center relative"
                      style={{ backgroundImage: `url("${post.images[0]}")` }}
                    >
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-white font-bold">+{post.images.length - 1}</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-6 mt-4">
                <ActionItem icon="favorite" count={post.likes} onClick={() => handleLike(post.id)} />
                <ActionItem icon="chat_bubble" count={post.comments} />
                <ActionItem icon="share" label="分享" />
              </div>
            </article>
          ))
        )}
      </main>

      <button className="fixed right-6 bottom-24 size-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      <BottomNav />
    </div>
  );
};

const TabItem = ({ label, active, onClick, ...rest }: { label: string; active?: boolean; onClick?: () => void; [key: string]: any }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center border-b-2 pb-3 pt-2 ${active ? 'border-primary text-slate-900' : 'border-transparent text-slate-500'}`}>
    <p className={`text-sm ${active ? 'font-bold' : 'font-medium'}`}>{label}</p>
  </button>
);

const ActionItem = ({ icon, count, label, onClick }: { icon: string; count?: number; label?: string; onClick?: () => void }) => (
  <button onClick={onClick} className="flex items-center gap-1.5 text-slate-600">
    <span className="material-symbols-outlined text-xl">{icon}</span>
    <span className="text-xs font-medium">{count || label}</span>
  </button>
);

export default Discovery;
