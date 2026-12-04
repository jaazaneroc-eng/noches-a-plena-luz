import { ArrowUp } from "lucide-react";
import { chapters } from "@/data/essay";
import { Reveal } from "./Reveal";

/**
 * Apartado final: despedida y agradecimiento a quien entró al interactivo.
 * La voz es la del equipo autor; nunca se citan palabras de las personas fotografiadas.
 */
export function Farewell() {
  return (
    <section
      id="despedida"
      aria-labelledby="despedida-title"
      className="relative scroll-mt-16 overflow-hidden border-t border-border"
    >
      {/* Resplandor de farol sobre el cierre */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,oklch(0.8_0.11_75/0.12),transparent_70%)]"
      />

      <div className="reading relative py-24 md:py-32">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-flame">Despedida</p>
          <h2
            id="despedida-title"
            className="mt-3 max-w-2xl font-serif text-4xl leading-[1.12] text-foreground md:text-5xl"
          >
            Gracias por quedarte hasta el final
          </h2>
        </Reveal>

        <Reveal delay={90} className="mt-8">
          <div className="prose-essay">
            <p>
              Si llegaste hasta aquí, algo de la noche se te quedó pegado. Gracias por entrar al
              interactivo, por detenerte frente a cada retrato y por escuchar lo que la plaza dice
              cuando nadie le presta atención.
            </p>
            <p>
              Estos cinco oficios siguen ocurriendo en la misma esquina de siempre. Lo que hicimos
              fue pedirles permiso para mirarlos un rato y traer la escena hasta tu pantalla. Que
              te haya acompañado un minuto o una hora, ya cumplió su propósito.
            </p>
          </div>
        </Reveal>

        <Reveal delay={160} className="mt-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            La ronda de esta noche
          </p>
          <ul className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1.5 font-serif text-lg italic leading-relaxed text-foreground/85">
            {chapters.map((c, i) => (
              <li key={c.id} className="flex items-baseline gap-3 whitespace-nowrap">
                <span>{c.artist.name}</span>
                {i < chapters.length - 1 && (
                  <span aria-hidden className="not-italic text-muted-foreground">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={220} className="mt-14 flex flex-col gap-6">
          <a
            href="#inicio"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-flame/60 hover:bg-surface"
          >
            <ArrowUp className="h-4 w-4" />
            Volver al inicio
          </a>
          <p className="font-serif text-lg italic text-muted-foreground">
            Nos vemos en la próxima noche. — El equipo de ACAPAR ARTE
          </p>
        </Reveal>
      </div>
    </section>
  );
}
