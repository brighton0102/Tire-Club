import { HelpCircle, MapPin, PackageSearch } from 'lucide-react';

import { QuickActionCard } from '../../../shared/components/domain/QuickActionCard';
import { Screen } from '../../../shared/components/layout/Screen';

export default function TyreClubHubPage() {
  return (
    <Screen
      description="Branches, products, and support nested inside the Deals tab."
      title="Tyre Club hub"
    >
      <div className="grid gap-3">
        <QuickActionCard
          description="Hours, contact numbers, map intents"
          icon={<MapPin size={18} />}
          title="Branches"
          to="/tyre-club/branches"
        />
        <QuickActionCard
          description="Tyres, services, fleet support"
          icon={<PackageSearch size={18} />}
          title="Products"
          to="/tyre-club/products"
        />
        <QuickActionCard
          description="Website, WhatsApp and support options"
          icon={<HelpCircle size={18} />}
          title="Help"
          to="/tyre-club/help"
        />
      </div>
    </Screen>
  );
}
