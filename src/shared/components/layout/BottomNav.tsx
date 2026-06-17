import { Heart, Home, Map, Tag, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

import steeringWheelIcon from '../../../assets/figma/steering-wheel-icon.svg';
import { cn } from '../../utils/cn';

type NavItem = {
  center: number;
  icon?: LucideIcon;
  image?: string;
  label: string;
  path: string;
};

const navItems: NavItem[] = [
  { label: 'Home', path: '/home', icon: Home, center: 36.5 },
  {
    label: 'Vehicles',
    path: '/vehicles',
    image: steeringWheelIcon,
    center: 115,
  },
  { label: 'Health', path: '/health', icon: Heart, center: 194 },
  { label: 'Trips', path: '/trips', icon: Map, center: 271 },
  { label: 'Deals', path: '/deals', icon: Tag, center: 348 },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto h-[103px] w-full max-w-[393px] rounded-t-[20px] bg-surface shadow-nav">
      <div className="relative h-full">
        {navItems.map(({ center, icon: Icon, image, label, path }) => (
          <NavLink
            key={path}
            style={{ left: center }}
            className={({ isActive }) =>
              cn(
                'absolute top-[28px] flex w-[64px] -translate-x-1/2 flex-col items-center text-center font-inter text-[11px] font-normal leading-none transition',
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
                  <span className="absolute left-1/2 top-[-14px] size-[9px] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary-start from-50% to-primary-end" />
                ) : null}
                {image ? (
                  <img
                    alt=""
                    aria-hidden="true"
                    className="size-[30px]"
                    src={image}
                  />
                ) : Icon ? (
                  <Icon aria-hidden size={30} strokeWidth={2} />
                ) : null}
                <span
                  className={cn(
                    'mt-0 font-inter text-[11px] leading-[13px]',
                    isActive ? 'font-bold' : 'font-normal',
                  )}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
