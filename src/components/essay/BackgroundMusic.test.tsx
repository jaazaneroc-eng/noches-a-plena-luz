import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BackgroundMusic } from "@/components/essay/BackgroundMusic";
import { registerPlayer } from "@/lib/audio-registry";
import type { AudioTrack } from "@/data/essay";

const track: AudioTrack = {
  src: "/assets/audio/space-oddity.mp3",
  title: "David Bowie — Space Oddity",
  description: "Canción de fondo",
};

/** jsdom no reproduce nada: simulamos `play` y buscamos el audio renderizado. */
function audioEl(container: HTMLElement) {
  const el = container.querySelector("audio");
  if (!el) throw new Error("no se renderizó el elemento de audio");
  return el as HTMLAudioElement;
}

const fakePlayer = (paused = false) => {
  const p = { paused, pause() { p.paused = true; } };
  return p;
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("BackgroundMusic", () => {
  it("intenta sonar sola al abrir el capítulo", async () => {
    const play = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);

    const { container, findByText } = render(<BackgroundMusic track={track} />);
    await findByText("Música de fondo");

    expect(play).toHaveBeenCalledTimes(1);
    expect(audioEl(container).querySelector("source")?.getAttribute("src")).toBe(
      "/assets/audio/space-oddity.mp3",
    );
  });

  it("pausa los demás audios de la página cuando arranca la canción", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    const other = fakePlayer(false);
    const off = registerPlayer(other);

    const { container, findByText } = render(<BackgroundMusic track={track} />);
    await findByText("Música de fondo");
    // El reproductor avisa al registro cuando de verdad empieza a sonar.
    audioEl(container).dispatchEvent(new Event("play"));

    expect(other.paused).toBe(true);
    off();
  });

  it("pide un toque si el navegador bloquea la reproducción automática", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(
      new DOMException("blocked", "NotAllowedError"),
    );

    const { findByText } = render(<BackgroundMusic track={track} />);

    expect(await findByText("Toca para escuchar")).toBeTruthy();
  });

  it("deja de sonar al salir del capítulo", async () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause");
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

    const { unmount, findByText } = render(<BackgroundMusic track={track} />);
    await findByText("Música de fondo");
    unmount();

    expect(pause).toHaveBeenCalled();
  });
});
