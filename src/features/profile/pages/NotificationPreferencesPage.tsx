import { Bell, CalendarDays, Mail, Phone } from 'lucide-react';

import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useNotificationPreferences } from '../../../shared/hooks/useAppData';
import {
  ProfileBackButton,
  ProfilePanel,
  ProfileScreen,
  ProfileToggle,
} from '../components/ProfileScreenChrome';

import type { ReactNode } from 'react';

function PreferenceRow({
  detail,
  enabled,
  icon,
  title,
}: {
  detail: string;
  enabled?: boolean;
  icon: ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E5E5E5] py-3 last:border-b-0">
      <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] border border-[#4567D5] bg-[#BFCBFF] text-[#3456BC]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-bold leading-tight">{title}</p>
        <p className="mt-1 truncate text-[12px] font-medium leading-tight text-[#666666]">
          {detail}
        </p>
      </div>
      <ProfileToggle enabled={enabled} />
    </div>
  );
}

export default function NotificationPreferencesPage() {
  const query = useNotificationPreferences();
  const preferences = query.data ?? [];

  return (
    <ProfileScreen>
      <header className="mt-[42px] flex items-center gap-4">
        <ProfileBackButton />
        <div>
          <h1 className="text-[22px] font-bold leading-none">Notifications</h1>
          <p className="mt-2 text-[14px] font-medium leading-none text-[#666666]">
            Manage reminder channels
          </p>
        </div>
      </header>

      <section className="mt-8">
        {query.isLoading ? <LoadingState label="Loading preferences" /> : null}
        <ProfilePanel className="px-4 py-1">
          <PreferenceRow
            detail="In-app alerts"
            enabled={preferences[0]?.enabled ?? true}
            icon={<Bell size={18} strokeWidth={2.2} />}
            title="Push notifications"
          />
          <PreferenceRow
            detail="+263 77 123 4567"
            enabled={preferences[1]?.enabled ?? true}
            icon={<Phone size={18} strokeWidth={2.2} />}
            title="WhatsApp reminders"
          />
          <PreferenceRow
            detail="tendai@gmail.com"
            enabled={preferences[2]?.enabled}
            icon={<Mail size={18} strokeWidth={2.2} />}
            title="Email reminders"
          />
          <div className="flex items-center gap-3 py-3">
            <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] border border-[#4567D5] bg-[#BFCBFF] text-[#3456BC]">
              <CalendarDays size={18} strokeWidth={2.2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-bold leading-tight">
                Default reminder day
              </p>
              <p className="mt-1 truncate text-[12px] font-medium leading-tight text-[#666666]">
                12th of each month
              </p>
            </div>
          </div>
        </ProfilePanel>
      </section>
    </ProfileScreen>
  );
}
