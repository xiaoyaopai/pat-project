import React from 'react';
import { api, Message } from '../lib/api';
import { useApi } from '../hooks/useApi';
import BottomNav from '../components/BottomNav';

const Messages: React.FC = () => {
  const { data: messages, loading, setData: setMessages } = useApi<Message[]>(() => api.messages.list(), []);

  const handleRead = async (id: string) => {
    try {
      await api.messages.markRead(id);
      setMessages((prev) =>
        (prev || []).map((m) => (m.id === id ? { ...m, unread: false } : m))
      );
    } catch (err) {
      console.error('Mark read failed:', err);
    }
  };

  return (
    <div className="relative flex h-screen w-full max-w-[430px] mx-auto flex-col overflow-hidden bg-bg-main shadow-2xl">
      <div className="flex items-center bg-bg-main/80 backdrop-blur-md sticky top-0 z-10 p-4 pb-2 justify-between border-b border-primary/10">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-symbols-outlined text-slate-700">settings</span>
        </div>
        <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center">消息</h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-slate-700">search</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
          </div>
        ) : (
          (messages || []).map((msg) => (
            <div 
              key={msg.id} 
              onClick={() => msg.unread && handleRead(msg.id)}
              className="flex items-center gap-4 bg-bg-main px-4 min-h-[88px] py-3 cursor-pointer hover:bg-primary/5 active:bg-primary/10 transition-all border-b border-primary/5"
            >
              <div className="relative shrink-0">
                {msg.type === 'system' ? (
                  <div className="flex items-center justify-center rounded-full bg-orange-100 text-orange-500 shrink-0 size-14 shadow-sm">
                    <span className="material-symbols-outlined text-3xl">notifications_active</span>
                  </div>
                ) : (
                  <div 
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14 ring-2 ring-primary/10" 
                    style={{ backgroundImage: `url("${msg.avatar}")` }}
                  ></div>
                )}
                {msg.unread && (
                  <div className="absolute -top-0.5 -right-0.5 size-3.5 bg-red-500 rounded-full border-2 border-bg-main"></div>
                )}
              </div>
              <div className="flex flex-col flex-1 justify-center">
                <div className="flex items-center justify-between mb-0.5">
                  <p className="text-slate-900 text-base font-semibold leading-normal">{msg.sender}</p>
                  <p className="text-slate-400 text-xs font-normal">{msg.time}</p>
                </div>
                <p className="text-slate-500 text-sm font-normal leading-normal line-clamp-1">{msg.content}</p>
              </div>
            </div>
          ))
        )}
        
        <div className="flex flex-col items-center py-10 opacity-30">
          <span className="material-symbols-outlined text-4xl mb-2">pets</span>
          <p className="text-xs">已显示所有消息</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Messages;
