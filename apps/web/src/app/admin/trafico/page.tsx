import { redirect } from "next/navigation";

/** El tráfico es ahora una pestaña de /admin. */
export default function Antigua() {
  redirect("/admin#trafico");
}
