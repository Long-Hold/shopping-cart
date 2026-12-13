import { useId } from "react";

import { useCartStore } from "../../../stores/cartStore";
import { ProductCard } from "../../productCard/ProductCard";

import { Icon } from "@mdi/react";
import { mdiMinus, mdiPlus } from "@mdi/js";

export function Checkout() {
  const items = useCartStore((state) => state.items);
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
                  <CartItem product={item} />
                </li>
              )
            })
          }
        </ul>
      </section>
    </>
  )
}

function CartItem({product}) {
  const inputId = useId();
  const normalize = (raw) => Math.max(1, parseInt(raw, 10) || 1);
  return (
    <>
      <ProductCard {...product} />
        <div>
          <button
            type="button"
          >
            <Icon path={mdiMinus} size={0.8} aria-hidden="true" />
          </button>
          <label
            className="visuallyHidden"
            htmlFor={inputId}
          >
              Quantity
          </label>
          <input
            type="number"
            id={inputId}
            name={inputId}
            value={product.quantity}
            min="1"
            step="1"
            // TODO: Change the values of the cart items themselves
            // onChange={(e) => setValue(e.target.value)}
            // onBlur={() => setValue(normalize(value))}
          />
          <button
            type="button"
          >
            <Icon path={mdiPlus} size={0.8} aria-hidden="true" />
          </button>
        </div>
    </>
  )
}