import { useId } from "react";

import { useCartStore } from "../../../stores/cartStore";
import { ProductCard } from "../../productCard/ProductCard";

import { Icon } from "@mdi/react";
import { mdiMinus, mdiPlus, mdiCartRemove } from "@mdi/js";
import { useState } from "react";

export function Checkout() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  console.log(Object.values(items))
  return (
    <>
      <h2>Checkout</h2>
      <section aria-label="Cart items">
        <ul>
          {
            Object.values(items).map((item) => {
              return (
                <li key={item.id}>
                  <CartItem 
                    product={item}
                    removeFromCart={removeFromCart}
                    updateQuantity={updateQuantity}  
                  />
                </li>
              )
            })
          }
        </ul>
      </section>
    </>
  )
}

function CartItem({ product, removeFromCart, updateQuantity }) {
  // Raw text only while typing. null means "show the store's value"
  const [draft, setDraft] = useState(null);
  const inputId = useId();

  const handleChange = (e) => {
    setDraft(e.target.value);

    // Commit right away, but only when the text is a valid quantity
    const parsed = parseInt(e.target.value, 10);
    if (parsed >= 1) updateQuantity(product.id, parsed);
  };

  return (
    <>
      <ProductCard {...product} />
      <div>
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={product.quantity <= 1}
          onClick={() => updateQuantity(product.id, product.quantity - 1)}
        >
          <Icon path={mdiMinus} size={0.8} aria-hidden="true" />
        </button>
        <label className="visuallyHidden" htmlFor={inputId}>Quantity</label>
        <input
          type="number"
          id={inputId}
          name={inputId}
          value={draft ?? product.quantity}
          min="1"
          step="1"
          onChange={handleChange}
          onBlur={() => setDraft(null)}
        />
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => updateQuantity(product.id, product.quantity + 1)}
        >
          <Icon path={mdiPlus} size={0.8} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Remove from cart"
          onClick={() => removeFromCart(product.id)}
        >
          <Icon path={mdiCartRemove} size={1} />
        </button>
      </div>
    </>
  );
}