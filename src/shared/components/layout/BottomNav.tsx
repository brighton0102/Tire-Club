import { Car, Heart, Home, Map, Tag } from 'lucide-react';
import { NavLink } from 'react-router-dom';

import { cn } from '../../utils/cn';

const navItems = [
  { label: 'Home', path: '/home', icon: Home },
  { label: 'Vehicles', path: '/vehicles', icon: Car },
  { label: 'Health', path: '/health', icon: Heart },
  { label: 'Trips', path: '/trips', icon: Map },
  { label: 'Deals', path: '/deals', icon: Tag },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[393px] rounded-t-[24px] border-t border-border-subtle bg-surface px-5 pb-[calc(env(safe-area-inset-bottom)+14px)] pt-5 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-5 gap-2">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            className={({ isActive }) =>
              cn(
                'relative grid min-h-[72px] place-items-center px-1 text-[13px] font-medium transition',
                isActive
                  ? 'text-primary'
                  : 'text-[#111] hover:text-textSecondary',
              )
            }
            to={path}
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                  <span className="absolute left-1/2 top-0 size-[9px] -translate-x-1/2 rounded-full bg-primary" />
                ) : null}
                <Icon aria-hidden size={31} strokeWidth={2} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
