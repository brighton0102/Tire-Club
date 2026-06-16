import { Screen } from '../../../shared/components/layout/Screen';
import { Badge } from '../../../shared/components/primitives/Badge';
import { Card } from '../../../shared/components/primitives/Card';
import { useProducts } from '../../../shared/hooks/useAppData';

export default function BuyTyresPage() {
  const products = useProducts().data ?? [];

  return (
    <Screen
      description="Browse popular fitments and service bundles."
      title="Buy tyres"
    >
      <div className="grid gap-3">
        {products.map((product) => (
          <Card key={product.id}>
            <Badge tone="primary">{product.category}</Badge>
            <p className="mt-3 font-bold text-textPrimary">{product.name}</p>
            <p className="mt-1 text-sm text-textSecondary">
              {product.description}
            </p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
