import { useCart } from "../context/CartContext";
import { IconBag, IconMinus, IconPlus, IconStar } from "./Icons";

export default function ProductCard({ product }) {
  const { items, addToCart, increment, decrement } = useCart();
  const inCart = items.find((i) => i.id === product.id);
  const discount = product.discountPercentage ? Math.round(product.discountPercentage) : 0;

  return (
    <article className="card">
      <div className="card-media">
        {discount >= 5 && <span className="card-badge">-{discount}%</span>}
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">{product.category}</span>
          {product.rating && (
            <span className="card-rating">
              <IconStar />
              {Number(product.rating).toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="card-title" title={product.title}>{product.title}</h3>

        <div className="card-footer">
          <p className="price">${product.price.toFixed(2)}</p>

          {inCart ? (
            <div className="qty">
              <button
                type="button"
                onClick={() => decrement(product.id)}
                aria-label="Decrease quantity"
              >
                <IconMinus />
              </button>
              <span>{inCart.qty}</span>
              <button
                type="button"
                onClick={() => increment(product.id)}
                aria-label="Increase quantity"
              >
                <IconPlus />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn card-add-btn"
              onClick={() => addToCart(product)}
            >
              <IconBag size={15} />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}