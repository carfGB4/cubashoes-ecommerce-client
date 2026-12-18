export default function ProductSkeletons() {
  return (
    <div className="product-grid">
      {[1, 2, 3, 4, 5, 6].map((item) => <div className="skeleton-card" key={item}><div /><span /><span /></div>)}
    </div>
  );
}
