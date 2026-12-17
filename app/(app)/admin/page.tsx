import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";

/** Korte ingang: /admin brengt je naar het dashboard, of eerst naar het inlogscherm. */
export default async function AdminPage() {
  redirect((await isLoggedIn()) ? "/dashboard" : "/inloggen");
}
