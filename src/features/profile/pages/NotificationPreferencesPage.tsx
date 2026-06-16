import { Screen } from '../../../shared/components/layout/Screen';
import { Card } from '../../../shared/components/primitives/Card';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useNotificationPreferences } from '../../../shared/hooks/useAppData';

export default function NotificationPreferencesPage() {
  const query = useNotificationPreferences();

  return (
    <Screen
      description="Manage WhatsApp, email and push reminders."
      title="Notifications"
    >
      {query.isLoading ? <LoadingState label="Loading preferences" /> : null}
      <div className="grid gap-3">
        {(query.data ?? []).map((preference) => (
          <Card
            key={preference.id}
            className="flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-bold text-textPrimary">{preference.label}</p>
              <p className="text-sm text-textSecondary">
                Vehicle and trip reminders
              </p>
            </div>
            <input
              aria-label={preference.label}
              className="size-6 accent-primary"
              defaultChecked={preference.enabled}
              type="checkbox"
            />
          </Card>
        ))}
      </div>
    </Screen>
  );
}
