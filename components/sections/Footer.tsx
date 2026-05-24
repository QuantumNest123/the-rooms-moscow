import { Logo } from "../Logo";
import { contact, navLinks } from "@/lib/rooms";

export function Footer() {
  return (
    <footer className="relative border-t border-champagne/8 bg-ink pt-16 pb-10">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-silver">
              Закрытое пространство развлечений на проспекте Вернадского.
              11 комнат, ужины от Дымзавода, паровые коктейли,
              кино и большие сцены — собрано под один вечер.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ember-300">
              Навигация
            </h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="link-underline text-sm text-silver hover:text-champagne"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ember-300">
              Связаться
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={contact.phoneHref} className="text-champagne hover:text-ember-200">
                  {contact.phone}
                </a>
              </li>
              <li className="text-silver">{contact.address}</li>
              <li className="text-silver">
                {contact.hours[0].d} · {contact.hours[0].t}
              </li>
              <li className="text-silver">
                {contact.hours[1].d} · {contact.hours[1].t}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-champagne/8 pt-8 text-xs text-ash sm:flex-row sm:items-center">
          <span className="font-mono uppercase tracking-[0.28em]">
            © THE ROOMS · MMXXIV
          </span>
          <span className="font-mono uppercase tracking-[0.28em]">
            18+ · Закрытое пространство для гостей
          </span>
        </div>
      </div>
    </footer>
  );
}
