import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md flex border-t border-slate-200 bg-white/90 backdrop-blur-xl px-4 pb-6 pt-2 z-50">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-1 flex-col items-center justify-center gap-1 ${
            isActive ? 'text-primary' : 'text-slate-400'
          }`
        }
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          home
        </span>
        <p className="text-[10px] font-bold">首页</p>
      </NavLink>
      <NavLink
        to="/discovery"
        className={({ isActive }) =>
          `flex flex-1 flex-col items-center justify-center gap-1 ${
            isActive ? 'text-primary' : 'text-slate-400'
          }`
        }
      >
        <span className="material-symbols-outlined">search</span>
        <p className="text-[10px] font-medium">发现</p>
      </NavLink>
      <NavLink
        to="/messages"
        className={({ isActive }) =>
          `flex flex-1 flex-col items-center justify-center gap-1 ${
            isActive ? 'text-primary' : 'text-slate-400'
          }`
        }
      >
        <span className="material-symbols-outlined">chat_bubble</span>
        <p className="text-[10px] font-medium">消息</p>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-1 flex-col items-center justify-center gap-1 ${
            isActive ? 'text-primary' : 'text-slate-400'
          }`
        }
      >
        <span className="material-symbols-outlined">person</span>
        <p className="text-[10px] font-medium">我的</p>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
