import { redirect } from "next/navigation";
import { preferredLanguage } from "../language";

export default async function LanguageRedirectPage() {
  redirect(`/${await preferredLanguage()}`);
}
