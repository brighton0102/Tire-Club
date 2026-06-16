import { MessageCircle, PhoneCall } from 'lucide-react';

import { Screen } from '../../../shared/components/layout/Screen';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';

export default function HelpPage() {
  return (
    <Screen
      description="Contact options for branch and product support."
      title="Help / contact"
    >
      <div className="grid gap-3">
        <Card>
          <MessageCircle aria-hidden className="text-success" size={28} />
          <p className="mt-4 font-bold text-textPrimary">WhatsApp support</p>
          <p className="mt-2 text-sm text-textSecondary">
            Start a message with your vehicle and branch details.
          </p>
          <Button className="mt-4" fullWidth>
            Open WhatsApp
          </Button>
        </Card>
        <Card>
          <PhoneCall aria-hidden className="text-primary" size={28} />
          <p className="mt-4 font-bold text-textPrimary">Call Tyre Club</p>
          <p className="mt-2 text-sm text-textSecondary">
            Speak with an advisor about tyres, finance, or service.
          </p>
          <Button className="mt-4" fullWidth variant="secondary">
            Call branch
          </Button>
        </Card>
      </div>
    </Screen>
  );
}
