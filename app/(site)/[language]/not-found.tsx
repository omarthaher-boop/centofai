import type { Metadata } from "next";
import NotFoundExperience from "../../components/not-found-experience";

export const metadata: Metadata = {
  title: "404 — CentofAi",
  robots: { index: false, follow: true },
};

export default function LanguageNotFound() {
  return <NotFoundExperience />;
}
