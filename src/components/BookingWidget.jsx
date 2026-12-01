"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { site } from "@/lib/site";

/**
 * TableFever reservation widget.
 *
 * The widget is the restaurant's existing booking system. It expects a global
 * `restoData` object plus an iframe carrying `data-tablefever-widget` to exist
 * before `widget.js` runs, so the script is injected by hand rather than
 * through next/script, which cannot guarantee that order against our markup.
 *
 * `embedMode: "inline"` is the part that matters. Without it the widget mounts
 * itself `position: fixed` as a floating launcher in the corner of the screen
 * and our in-page container stays empty, which is exactly the blank panel this
 * page used to show. In inline mode it renders the booking form in place and
 * reports its height back through `inlineWidgetHeightChanged`.
 *
 * Because it is a third-party embed on the page that matters most, there is a
 * hard fallback: if the script has not produced a rendered widget within a few
 * seconds (blocked, offline, ad-blocker), the hosted booking page and the phone
 * number are offered instead. The visitor is never left looking at a blank box.
 */
const SCRIPT_SRC = `${site.booking.baseHref}/src/widget-v-4/widget/dist/widget.js`;
const IFRAME_SRC = `${site.booking.baseHref}/src/widget-v-4/app/dist/index.html`;

export default function BookingWidget({ locale, dict, minHeight = 620 }) {
  const hostRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let settled = false;

    // The widget reads its configuration off this global.
    window.restoData = {
      id: "widgetData",
      restoHashId: site.booking.restoHashId,
      restoToken: site.booking.restoToken,
      restoThemeId: site.booking.restoThemeId,
      baseHref: site.booking.baseHref,
      language: locale,
      embedMode: "inline",
    };

    const iframe = document.createElement("iframe");
    iframe.setAttribute("TableFever", "");
    iframe.setAttribute("data-tablefever-widget", "");
    iframe.setAttribute("title", dict.reserve.title);
    iframe.src = IFRAME_SRC;
    iframe.style.width = "100%";
    iframe.style.minHeight = `${minHeight}px`;
    iframe.style.transition = "height 0.3s ease";
    iframe.style.border = "0";
    iframe.style.display = "block";
    host.replaceChildren(iframe);

    const settle = (next) => {
      if (settled) return;
      settled = true;
      setStatus(next);
    };

    iframe.addEventListener("load", () => settle("ready"), { once: true });
    iframe.addEventListener("error", () => settle("failed"), { once: true });

    // Two height protocols: the inline widget posts an object, and older
    // embeds post a ["setHeight", n] tuple. Accept both.
    const onMessage = (event) => {
      let height = null;
      if (Array.isArray(event.data) && event.data[0] === "setHeight") {
        height = Number(event.data[1]);
      } else if (event.data?.id === "inlineWidgetHeightChanged") {
        height = Number(event.data.height);
      } else if (event.data?.id === "widgetReady") {
        settle("ready");
        return;
      } else {
        return;
      }

      if (Number.isFinite(height) && height > 120) {
        iframe.style.height = `${Math.ceil(height)}px`;
        iframe.style.minHeight = "0px";
      }
      settle("ready");
    };
    window.addEventListener("message", onMessage);

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener("error", () => settle("failed"), { once: true });
    document.body.appendChild(script);

    // If nothing has loaded by now, something is blocking it.
    const timeout = window.setTimeout(() => settle("failed"), 8000);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("message", onMessage);
      script.remove();
    };
  }, [locale, dict.reserve.title, minHeight]);

  const bookingUrl = `${site.booking.directUrl}?lang=${locale}`;

  return (
    <div>
      <div
        className="border-sand/55 relative overflow-hidden border bg-white"
        style={{ minHeight: status === "ready" || status === "failed" ? 0 : minHeight }}
      >
        {status === "loading" ? (
          <div
            className="text-slate absolute inset-0 flex items-center justify-center gap-3 text-sm"
            role="status"
          >
            <span className="border-sand border-t-gold size-4 animate-spin rounded-full border-2" />
            {dict.common.loading}
          </div>
        ) : null}

        <div ref={hostRef} className={status === "failed" ? "hidden" : ""} />

        {status === "failed" ? (
          <div className="p-7 sm:p-10">
            <h3 className="font-display text-ink text-2xl">{dict.reserve.widgetFallbackTitle}</h3>
            <p className="text-slate mt-3 max-w-prose text-sm">
              {dict.reserve.widgetFallbackBody.replace("{phone}", site.phone.display)}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-gold"
              >
                {dict.reserve.widgetFallbackCta}
                <Icon name="arrowUpRight" size={14} />
              </a>
              <a href={site.phone.href} className="btn btn-outline">
                <Icon name="phone" size={15} />
                {site.phone.display}
              </a>
            </div>
          </div>
        ) : null}
      </div>

      {/* Always offered, not only on failure, some guests simply prefer it. */}
      {status !== "failed" ? (
        <p className="text-slate/80 mt-4 text-center text-xs">
          <a href={bookingUrl} target="_blank" rel="noreferrer noopener" className="link-inline">
            {dict.reserve.widgetFallbackCta}
          </a>
          {" · "}
          <a href={site.phone.href} className="link-inline">
            {site.phone.display}
          </a>
        </p>
      ) : null}
    </div>
  );
}
