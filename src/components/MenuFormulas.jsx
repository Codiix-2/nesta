import { menu } from "@/content/menu";
import { price } from "@/lib/format";

/**
 * The menu formulas, as the two-by-two choice they actually are.
 *
 * They used to be four side-by-side columns, which made the same two decisions
 * look like four options and left half the cells blank. A guest picks a number
 * of courses and then whether to take the wine pairing, so that is the grid:
 * courses down the side, wine across the top, price at the intersection.
 *
 * A real `<table>`, because this is tabular data and a screen reader should be
 * able to read out "5 courses, with wine pairing, 130 euro".
 *
 * The rows are derived from `content/menu.js`, so adding a three-course formula
 * grows a row on its own and a missing combination shows a dash rather than a
 * gap.
 */
export default function MenuFormulas({ locale, dict, className = "" }) {
  const courseCounts = [...new Set(menu.formulas.map((formula) => formula.courses))].sort(
    (a, b) => a - b,
  );

  const find = (courses, wine) =>
    menu.formulas.find((formula) => formula.courses === courses && Boolean(formula.wine) === wine);

  return (
    /* The rule and the spacing sit on the wrapper, not the table: with
       `border-collapse: collapse` a browser ignores padding on a <table>
       element, which left the column headings touching the line above them. */
    <div className={className}>
      <table className="w-full border-collapse text-center">
        <caption className="sr-only">{dict.menu.priceTableCaption}</caption>

        <thead>
          <tr>
            <td className="w-[30%]" />
            <th
              scope="col"
              className="border-sand text-slate border-b px-2 pt-1 pb-5 text-[0.5625rem] font-bold tracking-[0.22em] uppercase sm:text-[0.625rem]"
            >
              {dict.menu.withoutWine}
            </th>
            <th
              scope="col"
              className="border-gold text-gold-deep border-b px-2 pt-1 pb-5 text-[0.5625rem] font-bold tracking-[0.22em] uppercase sm:text-[0.625rem]"
            >
              {dict.menu.withWine}
            </th>
          </tr>
        </thead>

        <tbody>
          {courseCounts.map((count) => (
            <tr key={count} className="border-sand/60 border-b last:border-b-0">
              <th scope="row" className="py-6 text-left">
                <span className="font-display text-ink text-3xl sm:text-4xl">{count}</span>
                <span className="text-slate mt-1 block text-[0.5625rem] tracking-[0.24em] uppercase">
                  {dict.menu.courses}
                </span>
              </th>

              {[false, true].map((wine) => {
                const formula = find(count, wine);
                return (
                  <td key={String(wine)} className="py-6 align-middle">
                    {formula ? (
                      <span
                        className={`font-display text-xl sm:text-2xl ${
                          wine ? "text-gold-deep" : "text-charcoal"
                        }`}
                      >
                        {price(formula.price, locale)}
                      </span>
                    ) : (
                      <span className="text-slate/40" aria-hidden="true">
                        &ndash;
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
