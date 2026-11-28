import { redirect } from "next/navigation";

/** Antigua página suelta: ahora es una sección de /admin. */
export default function Antigua() {
  redirect("/admin#afiliados");
}
