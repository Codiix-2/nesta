import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";

/** A 404 outside any locale: send the visitor into the site proper. */
export default function RootNotFound() {
  redirect(`/${defaultLocale}`);
}
