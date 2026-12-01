import { price as formatPrice, pick } from "@/lib/format";

/**
 * A dish, rendered the way a printed menu sets one: name in small caps on the
 * left, price on the right, leader dots between them, the description beneath.
 *
 * On a narrow screen the leader dots are dropped and the price moves under the
 * name, chasing a dotted line across 360px is unreadable.
 */
export function Dish({ dish, locale, dict, showPrice = true }) {
  const description = pick(dish.desc, locale);
  const note = pick(dish.note, locale);

  return (
    <li className="py-5 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 className="font-display text-ink text-lg tracking-[0.06em] sm:text-xl">{dish.name}</h3>
        {showPrice && dish.price != null ? (
          <>
            <span aria-hidden="true" className="leader hidden sm:block" />
            <p className="text-gold-deep text-base sm:text-lg">
              {formatPrice(dish.price, locale)}
              {dish.perPerson ? (
                <span className="text-slate/70 ml-1 text-xs">{dict.common.perPerson}</span>
              ) : null}
            </p>
          </>
        ) : null}
      </div>

      {description ? (
        <p className="text-slate mt-1.5 max-w-2xl text-sm leading-relaxed">{description}</p>
      ) : null}

      {note ? (
        <p className="text-gold-deep/80 mt-1 text-xs tracking-[0.14em] uppercase">{note}</p>
      ) : null}
    </li>
  );
}

export default function DishList({ dishes, locale, dict, showPrice = true, className = "" }) {
  return (
    <ul className={`divide-sand/60 divide-y ${className}`}>
      {dishes.map((dish) => (
        <Dish key={dish.name} dish={dish} locale={locale} dict={dict} showPrice={showPrice} />
      ))}
    </ul>
  );
}
