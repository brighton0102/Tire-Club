import { Screen } from '../../../shared/components/layout/Screen';
import { Badge } from '../../../shared/components/primitives/Badge';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';

export default function BuyOnCreditPage() {
  return (
    <Screen
      description="Flexible tyre replacement plans for members and fleets."
      title="Buy on credit"
    >
      <Card>
        <Badge tone="primary">Finance</Badge>
        <p className="mt-4 text-[15px] font-semibold text-textPrimary">
          Replace tyres now, pay over time
        </p>
        <p className="mt-2 text-sm leading-6 text-textSecondary">
          Submit your details and a Tyre Club advisor will explain eligibility,
          payment windows and branch availability.
        </p>
        <Button className="mt-5" fullWidth>
          Request callback
        </Button>
      </Card>
    </Screen>
  );
}
