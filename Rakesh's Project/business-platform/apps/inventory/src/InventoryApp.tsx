import { useState } from 'react';
import type { ModuleProps } from '@platform/module-contracts';

interface InventoryAppProps {
  moduleProps: ModuleProps;
}

interface StockItem {
  sku: string;
  name: string;
  quantity: number;
}

export function InventoryApp({ moduleProps }: InventoryAppProps) {
  const [items] = useState<StockItem[]>([
    { sku: 'SKU-001', name: 'Widget A', quantity: 120 },
    { sku: 'SKU-002', name: 'Widget B', quantity: 45 },
  ]);

  return (
    <div className="inv-rounded-lg inv-border inv-border-slate-200 inv-p-4">
      <h2 className="inv-text-lg inv-font-semibold">Inventory Management</h2>
      <p className="inv-mt-1 inv-text-sm inv-text-slate-500">
        Business {moduleProps.businessId} · role: {moduleProps.role}
      </p>
      <ul className="inv-mt-3 inv-divide-y inv-divide-slate-100 inv-text-sm">
        {items.map((item) => (
          <li key={item.sku} className="inv-flex inv-justify-between inv-py-2">
            <span>{item.name}</span>
            <span className="inv-text-slate-500">{item.quantity} in stock</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
