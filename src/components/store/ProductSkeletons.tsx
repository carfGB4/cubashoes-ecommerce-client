import type { ReactElement } from 'react';

const PLACEHOLDERS: readonly number[] = [1, 2, 3, 4, 5, 6];

export default function ProductSkeletons(): ReactElement {
  return (
    <div className="product-grid">
      {PLACEHOLDERS.map((item) => <div className="skeleton-card" key={item}><div /><span /><span /></div>)}
    </div>
  );
}
