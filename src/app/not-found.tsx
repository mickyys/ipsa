import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[760px] px-5 py-28 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="section-title">No encontramos esta página</h1>
      <p className="mt-5 text-ink-mute">Puede que el enlace haya cambiado. Prueba desde la portada o escríbenos.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-blue">Ir al inicio</Link>
        <Link href="/contacto" className="btn border border-slate-300">Contacto</Link>
      </div>
    </section>
  );
}
