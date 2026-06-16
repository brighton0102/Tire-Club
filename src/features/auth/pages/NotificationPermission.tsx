import { BellRing } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { Screen } from '../../../shared/components/layout/Screen';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';

export default function NotificationPermission() {
  const navigate = useNavigate();

  return (
    <Screen
      description="Get reminders before important vehicle dates become urgent."
      title="Allow notifications?"
    >
      <Card className="text-center">
        <BellRing aria-hidden className="mx-auto text-primary" size={42} />
        <p className="mt-4 text-[15px] font-semibold text-textPrimary">
          Service, licence, trip and tyre alerts
        </p>
        <p className="mt-2 text-sm text-textSecondary">
          You can adjust WhatsApp, email, and push preferences later in profile
          settings.
        </p>
        <div className="mt-6 grid gap-3">
          <Button fullWidth onClick={() => navigate('/onboarding/vehicle')}>
            Enable reminders
          </Button>
          <Button
            fullWidth
            variant="secondary"
            onClick={() => navigate('/onboarding/vehicle')}
          >
            Skip for now
          </Button>
        </div>
      </Card>
    </Screen>
  );
}
