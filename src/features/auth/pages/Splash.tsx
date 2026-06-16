import { ArrowRight, ShieldCheck, Wrench } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';
import { AuthLayout } from '../components/AuthLayout';

export default function Splash() {
  const navigate = useNavigate();

  return (
    <AuthLayout
      description="Vehicle health, trip planning, compliance reminders, and member deals in one mobile-first experience."
      title="Stay road-ready."
    >
      <div className="grid flex-1 content-between gap-6">
        <div className="grid gap-3">
          <Card>
            <ShieldCheck aria-hidden className="mb-4 text-success" size={28} />
            <p className="font-bold text-textPrimary">
              Never miss a compliance date
            </p>
            <p className="mt-2 text-sm text-textSecondary">
              Licence, insurance, service and checkup reminders.
            </p>
          </Card>
          <Card>
            <Wrench aria-hidden className="mb-4 text-warning" size={28} />
            <p className="font-bold text-textPrimary">
              Track tyre and vehicle checks
            </p>
            <p className="mt-2 text-sm text-textSecondary">
              Keep every car ready for work, school, and long trips.
            </p>
          </Card>
        </div>
        <div className="grid gap-3">
          <Button fullWidth onClick={() => navigate('/sign-in')}>
            Get started <ArrowRight size={18} />
          </Button>
          <Button
            fullWidth
            variant="secondary"
            onClick={() => navigate('/sign-up')}
          >
            Create account
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
}
