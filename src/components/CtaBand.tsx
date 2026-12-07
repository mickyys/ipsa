import Link from "next/link";
import Icon from "./Icon";

export default function CtaBand({
  eyebrow = "¿Tienes una consulta?",
  title = "Estamos para ayudarte",
  label = "Escríbenos",
  href = "/contacto",
}: {
  eyebrow?: string;
  title?: string;
  label?: string;
  href?: string;
}) {
  return (
    <section className="bg-gold">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-9 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[9px] font-extrabold uppercase tracking-[.16em] text-[#745400]">{eyebrow}</p>
          <h2 className="mt-1 font-heading text-[30px] font-semibold">{title}</h2>
        </div>
        <Link href={href} className="btn btn-blue w-fit">
          {label} <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
