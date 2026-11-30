import { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { AudioTrack } from "@/data/essay";
import { claimPlayback, registerPlayer } from "@/lib/audio-registry";

const MIME: Record<string, string> = { mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg" };

/**
 * Música de fondo del capítulo: suena al abrir la página del artista.
 * Si el navegador la bloquea (entrada directa, sin gesto previo), basta el
 * primer clic o tecla de la visita para que arranque; el control de abajo a la
 * derecha siempre permite encenderla, apagarla o silenciarla a mano.
 */
export function BackgroundMusic({ track }: { track: AudioTrack }) {
  const ref = useRef<HTMLAudioElement>(null);
  const detachGestureRef = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [muted, setMuted] = useState(false);

  const ext = track.src.split(".").pop()?.toLowerCase() ?? "mp3";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.volume = 0.5;
    el.loop = true;
    const off = registerPlayer(el);
    let alive = true;

    const detach = () => {
      window.removeEventListener("click", onGesture);
      window.removeEventListener("keydown", onGesture);
      detachGestureRef.current = () => {};
    };
    detachGestureRef.current = detach;

    const attempt = () => {
      // Si ya suena (p. ej. porque el clic en el botón la arrancó antes), no hace nada.
      if (!alive || !el.paused) return;
      el.play().then(
        () => setBlocked(false),
        () => {
          if (alive) setBlocked(true);
        },
      );
    };

    function onGesture() {
      attempt();
    }

    attempt();
    window.addEventListener("click", onGesture);
    window.addEventListener("keydown", onGesture);

    return () => {
      alive = false;
      detach();
      el.pause();
      off();
    };
  }, [track.src]);

  useEffect(() => {
    if (ref.current) ref.current.muted = muted;
  }, [muted]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) void el.play().then(() => setBlocked(false), () => setBlocked(true));
    else el.pause();
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-end p-3 sm:p-5">
      <audio
        ref={ref}
        preload="auto"
        onPlay={(e) => {
          claimPlayback(e.currentTarget);
          detachGestureRef.current();
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
      >
        <source src={track.src} type={MIME[ext] ?? undefined} />
      </audio>

      <div className="callout pointer-events-auto flex w-[min(320px,calc(100vw-1.5rem))] items-center gap-3 p-2.5 shadow-float">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pausar ${track.title}` : `Reproducir ${track.title}`}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
        >
          {playing ? (
            <Pause className="h-4 w-4" fill="currentColor" strokeWidth={0} />
          ) : (
            <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={0} />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <Music2 className="h-3 w-3 shrink-0" aria-hidden />
            {blocked ? "Toca para escuchar" : "Música de fondo"}
          </p>
          <p className="truncate text-[13px] leading-tight text-foreground">{track.title}</p>
        </div>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Activar sonido" : "Silenciar"}
          className="block-hover grid h-8 w-8 shrink-0 place-items-center text-muted-foreground hover:text-foreground"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
