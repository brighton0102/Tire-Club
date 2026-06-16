import { Bell, LogOut, Settings } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { Screen } from '../../../shared/components/layout/Screen';
import { Avatar } from '../../../shared/components/primitives/Avatar';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';
import { useAuth } from '../../auth/authStore';

export default function ProfilePage() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/sign-in', { replace: true });
  }

  return (
    <Screen
      description="Account info, membership and preferences."
      title="Profile"
    >
      <Card className="text-center">
        <Avatar
          className="mx-auto size-16 rounded-[16px] text-xl"
          name={user?.name}
        />
        <p className="mt-4 text-[20px] font-bold text-textPrimary">
          {user?.name}
        </p>
        <p className="text-sm text-textSecondary">{user?.email}</p>
        <p className="mt-3 font-mono text-xs text-textTertiary">
          {user?.membershipNumber}
        </p>
      </Card>
      <div className="mt-4 grid gap-3">
        <Button fullWidth variant="secondary">
          <Link
            className="inline-flex items-center gap-2"
            to="/profile/notifications"
          >
            <Bell size={16} /> Notification preferences
          </Link>
        </Button>
        <Button fullWidth variant="secondary">
          <Link
            className="inline-flex items-center gap-2"
            to="/profile/settings"
          >
            <Settings size={16} /> App settings
          </Link>
        </Button>
        <Button fullWidth variant="danger" onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </Button>
      </div>
    </Screen>
  );
}
