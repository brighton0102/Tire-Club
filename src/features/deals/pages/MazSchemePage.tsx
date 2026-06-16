import { Screen } from '../../../shared/components/layout/Screen';
import { Badge } from '../../../shared/components/primitives/Badge';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';

export default function MazSchemePage() {
  return (
    <Screen
      description="Preferential service terms for MAZ transport operators."
      title="MAZ scheme"
    >
      <Card>
        <Badge tone="warning">Partner</Badge>
        <p className="mt-4 text-[15px] font-semibold text-textPrimary">
          Member fleet support
        </p>
        <p className="mt-2 text-sm leading-6 text-textSecondary">
          Access priority inspections, tyre support, and compliance-friendly
          service records for registered fleets.
        </p>
        <Button className="mt-5" fullWidth>
          Contact Tyre Club
        </Button>
      </Card>
    </Screen>
  );
}
