import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  IconBag,
  IconCard,
  IconCash,
  IconCheckCircle,
  IconCrosshair,
  IconLock,
  IconMapPin,
  IconMinus,
  IconPlus,
  IconSmartphone,
  IconTrash,
} from "../components/Icons";

export default function Cart() {
  const { items, total, increment, decrement, removeItem, clearCart } = useCart();
  const { user } = useAuth();

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    phone: "",
    street: "",
    city: "",
    pincode: "",
    landmark: "",
    type: "Home",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [upiId, setUpiId] = useState("");
  const [locating, setLocating] = useState(false);
  const [locMsg, setLocMsg] = useState("");
  const [placing, setPlacing] = useState(false);
  const [formError, setFormError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(null);

  const shipping = total >= 75 || total === 0 ? 0 : 4.99;
  const grandTotal = total + shipping;

  const updateField = (field) => (e) => {
    setAddress((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setLocMsg("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    setLocMsg("");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
          );
          const data = await res.json();
          const a = data.address || {};
          setAddress((prev) => ({
            ...prev,
            street: [a.road, a.suburb || a.neighbourhood].filter(Boolean).join(", ") || prev.street,
            city: a.city || a.town || a.state_district || prev.city,
            pincode: a.postcode || prev.pincode,
          }));
          setLocMsg("Location detected and filled.");
        } catch {
          setLocMsg(`Coordinates captured (${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}). Please verify address.`);
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocMsg("Unable to access location. Please allow permission or enter manually.");
        setLocating(false);
      },
      { timeout: 8000 }
    );
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    setFormError("");
    if (!address.fullName.trim() || !address.phone.trim() || !address.street.trim() || !address.city.trim() || !address.pincode.trim()) {
      setFormError("Please complete all required delivery address fields.");
      return;
    }
    if (paymentMethod === "upi" && !upiId.includes("@")) {
      setFormError("Please enter a valid UPI ID (e.g., name@upi).");
      return;
    }

    setPlacing(true);
    setTimeout(() => {
      const orderId = "SE-" + Math.floor(100000 + Math.random() * 900000);
      setOrderPlaced({
        orderId,
        total: grandTotal,
        itemCount: items.reduce((s, i) => s + i.qty, 0),
        paymentMethod,
        address: { ...address },
      });
      clearCart();
      setPlacing(false);
    }, 900);
  };

  if (orderPlaced) {
    const paymentLabels = {
      cod: "Cash on Delivery",
      upi: "UPI Payment",
      card: "Credit / Debit Card",
    };

    return (
      <section className="order-success">
        <div className="success-icon">
          <IconCheckCircle />
        </div>
        <span className="section-kicker">Order Confirmed</span>
        <h2>Thank you, {orderPlaced.address.fullName}</h2>
        <p className="muted">
          Your order <strong>#{orderPlaced.orderId}</strong> ({orderPlaced.itemCount} item
          {orderPlaced.itemCount > 1 ? "s" : ""}) has been received and is being prepared.
        </p>

        <div className="receipt-box">
          <div>
            <span>Delivering to ({orderPlaced.address.type})</span>
            <strong>
              {orderPlaced.address.street}, {orderPlaced.address.city} — {orderPlaced.address.pincode}
            </strong>
          </div>
          <div>
            <span>Payment Method</span>
            <strong>{paymentLabels[orderPlaced.paymentMethod]}</strong>
          </div>
          <div>
            <span>Total Paid / Payable</span>
            <strong>${orderPlaced.total.toFixed(2)}</strong>
          </div>
        </div>

        <Link className="btn" to="/">
          Continue Shopping
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="empty-state">
        <IconBag size={42} />
        <h2>Your shopping bag is empty</h2>
        <p className="muted">Explore our curated catalogue and add items you love.</p>
        <Link className="btn" to="/">Browse Catalogue</Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="page-title-row">
        <div>
          <span className="section-kicker">Review &amp; Checkout</span>
          <h2>Your Shopping Bag</h2>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={clearCart}>
          <IconTrash />
          <span>Clear bag</span>
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items-col">
          <ul className="cart-list">
            {items.map((i) => (
              <li key={i.id} className="cart-row">
                <img src={i.thumbnail} alt={i.title} />
                <div className="cart-info">
                  <strong>{i.title}</strong>
                  <span className="muted">${i.price.toFixed(2)} each</span>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => removeItem(i.id)}
                  >
                    <IconTrash size={13} /> Remove
                  </button>
                </div>

                <div className="cart-row-right">
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => decrement(i.id)}
                      aria-label="Decrease quantity"
                    >
                      <IconMinus />
                    </button>
                    <span>{i.qty}</span>
                    <button
                      type="button"
                      onClick={() => increment(i.id)}
                      aria-label="Increase quantity"
                    >
                      <IconPlus />
                    </button>
                  </div>
                  <span className="line-total">${(i.price * i.qty).toFixed(2)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="checkout-panel" onSubmit={handleCheckout}>
          <div className="checkout-section">
            <div className="checkout-head">
              <h3>
                <IconMapPin /> Delivery Address
              </h3>
              <button
                type="button"
                className="btn-locate"
                onClick={handleDetectLocation}
                disabled={locating}
              >
                <IconCrosshair size={14} />
                <span>{locating ? "Locating..." : "Use my location"}</span>
              </button>
            </div>

            {locMsg && <p className="loc-msg">{locMsg}</p>}

            <div className="address-types">
              {["Home", "Work", "Other"].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`chip ${address.type === t ? "active" : ""}`}
                  onClick={() => setAddress((p) => ({ ...p, type: t }))}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="form-grid">
              <label>
                Full Name *
                <input
                  value={address.fullName}
                  onChange={updateField("fullName")}
                  placeholder="Recipient name"
                  required
                />
              </label>
              <label>
                Phone Number *
                <input
                  type="tel"
                  value={address.phone}
                  onChange={updateField("phone")}
                  placeholder="10-digit mobile"
                  required
                />
              </label>
            </div>

            <label>
              House No., Building, Street *
              <input
                value={address.street}
                onChange={updateField("street")}
                placeholder="Flat / Street / Locality"
                required
              />
            </label>

            <div className="form-grid">
              <label>
                City *
                <input
                  value={address.city}
                  onChange={updateField("city")}
                  placeholder="City"
                  required
                />
              </label>
              <label>
                Pincode *
                <input
                  value={address.pincode}
                  onChange={updateField("pincode")}
                  placeholder="Postal code"
                  required
                />
              </label>
            </div>

            <label>
              Landmark (Optional)
              <input
                value={address.landmark}
                onChange={updateField("landmark")}
                placeholder="Near park, opposite station..."
              />
            </label>
          </div>

          <div className="checkout-section">
            <h3>Payment Method</h3>
            <div className="payment-options">
              <label className={`pay-option ${paymentMethod === "cod" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <IconCash />
                <div>
                  <strong>Cash on Delivery</strong>
                  <span>Pay with cash or UPI at doorstep</span>
                </div>
              </label>

              <label className={`pay-option ${paymentMethod === "upi" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                <IconSmartphone />
                <div>
                  <strong>UPI (GPay / PhonePe / Paytm)</strong>
                  <span>Instant verified transfer</span>
                </div>
              </label>

              {paymentMethod === "upi" && (
                <input
                  className="sub-input"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="Enter UPI ID (e.g. name@okaxis)"
                  required
                />
              )}

              <label className={`pay-option ${paymentMethod === "card" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <IconCard />
                <div>
                  <strong>Credit / Debit Card</strong>
                  <span>Visa, Mastercard, RuPay</span>
                </div>
              </label>
            </div>
          </div>

          <div className="summary-box">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row summary-total">
              <strong>Total</strong>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>
          </div>

          {formError && <p className="error">{formError}</p>}

          <button type="submit" className="btn btn-full" disabled={placing}>
            {placing ? (
              <>
                <span className="spinner" />
                <span>Placing Order...</span>
              </>
            ) : (
              <>
                <IconLock size={15} />
                <span>
                  {paymentMethod === "cod" ? "Place Order (Cash on Delivery)" : `Pay $${grandTotal.toFixed(2)}`}
                </span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}