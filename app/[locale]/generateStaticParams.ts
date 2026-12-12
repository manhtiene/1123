// frontend/app/[locale]/generateStaticParams.ts
import { routing } from "../../language/i18n/routing";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
