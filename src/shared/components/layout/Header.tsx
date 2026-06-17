import { Bell, Home } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../../../features/auth/authStore';
import { vehicleService } from '../../services/dataServices';
import { Avatar } from '../primitives/Avatar';

const titles: Record<string, string> = {
  '/home': 'Tyre Club',
  '/vehicles': 'Vehicles',
  '/health': 'Health',
  '/trips': 'Trips',
  '/deals': 'Deals',
  '/tyre-club': 'Tyre Club',
  '/profile': 'Profile',
};

export function Header() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/home';
  const isVehicleFlow = location.pathname.startsWith('/vehicles');
  const isHealth = location.pathname === '/health';
  const isTripsFlow = location.pathname.startsWith('/trips');
  const isDealsFlow =
    location.pathname.startsWith('/deals') ||
    location.pathname.startsWith('/tyre-club');
  const isProfileFlow = location.pathname.startsWith('/profile');
  const isSetupFlow =
    location.pathname.startsWith('/notifications') ||
    location.pathname.startsWith('/onboarding');
  const title =
    Object.entries(titles).find(
      ([path]) =>
        location.pathname === path || location.pathname.startsWith(`${path}/`),
    )?.[1] ?? 'Tyre Club';
  const hasHomeVehicles = isHome && vehicleService.hasHomeVehicles();

  if (
    isVehicleFlow ||
    isHealth ||
    isTripsFlow ||
    isDealsFlow ||
    isProfileFlow ||
    isSetupFlow
  ) {
    return null;
  }

  if (isHome) {
    return (
      <header className="sticky top-0 z-20 bg-surface">
        <div className="flex h-16 items-center justify-between border-b border-border-field px-8 text-textPrimary">
          <span className="text-[20px] font-bold leading-none">9:41</span>
          <span className="flex items-center gap-2 text-[16px] font-bold leading-none">
            <span className="tracking-[0.12em]">•••</span>
            <span className="text-[16px]">▲</span>
          </span>
        </div>
        <div className="flex items-center justify-between bg-surface px-6 pb-5 pt-[82px]">
          <button
            className="flex items-center gap-4 text-left"
            type="button"
            onClick={() => navigate('/home')}
          >
            <Home size={28} strokeWidth={2.4} />
            <span className="text-[24px] font-semibold leading-none text-textPrimary">
              Home
            </span>
          </button>
          <div className="flex items-center gap-4">
            {hasHomeVehicles ? (
              <button
                aria-label="Notifications"
                className="relative grid size-[36px] place-items-center text-textPrimary"
                type="button"
              >
                <Bell size={29} strokeWidth={2.3} />
                <span className="absolute right-0 top-0 grid size-[18px] place-items-center rounded-full bg-[#FF1564] text-[11px] font-bold leading-none text-surface">
                  3
                </span>
              </button>
            ) : null}
            <Link aria-label="Open profile" to="/profile">
              <Avatar name={user?.name} />
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-background/95 px-6 pb-3 pt-5 backdrop-blur">
      <button
        className="min-w-0 text-left"
        type="button"
        onClick={() => navigate('/home')}
      >
        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-textTertiary">
          Tyre Club
        </span>
        <span className="block truncate text-[18px] font-bold leading-tight text-textPrimary">
          {title}
        </span>
      </button>
      <div className="flex items-center gap-3">
        <button
          aria-label="Notifications"
          className="relative grid size-8 place-items-center rounded-full text-textPrimary"
          type="button"
        >
          <Bell size={18} strokeWidth={2.2} />
          <span className="absolute right-1 top-1 size-2 rounded-full bg-[#FF1564]" />
        </button>
        <Link aria-label="Open profile" to="/profile">
          <Avatar name={user?.name} />
        </Link>
      </div>
    </header>
  );
}
