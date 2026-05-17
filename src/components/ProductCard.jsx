function ProductCard({ name, price }) {
  return (
    <div className="card-child">
      <h3>{name}</h3>
      <p>Harga: Rp {price}</p>
    </div>
  );
}

export default ProductCard;