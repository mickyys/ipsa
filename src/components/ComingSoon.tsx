import Icon from "./Icon";

export default function ComingSoon({
  title,
  text,
  icon = "photo",
}: {
  title: string;
  text: string;
  icon?: string;
}) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[720px] rounded-[28px] border border-slate-200 bg-white px-6 py-14 text-center shadow-[0_20px_60px_-30px_rgba(6,46,103,.35)] sm:px-12">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Icon name={icon} className="size-7" />
        </span>
        <p className="mt-7 text-[11px] font-extrabold uppercase tracking-[.2em] text-crimson">Próximamente</p>
        <h2 className="mt-3 font-heading text-[32px] font-semibold leading-[1.1] text-title sm:text-[38px]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[520px] text-[14px] leading-7 text-ink-mute">{text}</p>
        <p className="mt-8 text-[12px] font-bold text-brand-700">
          Mientras tanto, puedes seguir nuestras novedades y actividades en el sitio.
        </p>
      </div>
    </section>
  );
}
