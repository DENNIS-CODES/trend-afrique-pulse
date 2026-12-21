import { notFound } from "next/navigation";

// Routes unknown paths under a locale (/fr/whatever) to the localised 404.
export default function CatchAll() {
  notFound();
}
