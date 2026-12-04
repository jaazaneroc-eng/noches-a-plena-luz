import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { allPhotos, chapters } from "./essay";

describe("Mapa de artistas", () => {
  it("tiene un marcador por artista, en orden y con el color pedido", () => {
    expect(chapters.map((c) => [c.artist.name, c.pin.color])).toEqual([
      ["Fernando Portocarrero", "#3E2B22"],
      ["Jean Carlo", "#388E3C"],
      ["Carlos Antonio", "#6D4C41"],
      ["Luis Lugo", "#E65100"],
      ["Priss Azabache", "#7B1FA2"],
    ]);
  });

  it("mantiene los marcadores dentro de la zona visible del mapa recortado", () => {
    // En pantallas apaisadas el mapa cubre la vista y recorta hasta un 10 % por lado.
    for (const c of chapters) {
      expect(c.pin.left).toBeGreaterThanOrEqual(12);
      expect(c.pin.left).toBeLessThanOrEqual(88);
      expect(c.pin.top).toBeGreaterThanOrEqual(12);
      expect(c.pin.top).toBeLessThanOrEqual(88);
    }
  });

  it("da a cada uno de los 5 artistas un video de YouTube", () => {
    expect(chapters.filter((c) => c.video?.youtubeId).length).toBe(5);
  });

  it("usa el video real de Jean Carlo, no el de muestra", () => {
    expect(chapters.find((c) => c.slug === "jean")?.video?.youtubeId).toBe("3UtkimU5n5s");
  });

  it("da a cada artista una dirección propia", () => {
    expect(new Set(chapters.map((c) => c.slug)).size).toBe(chapters.length);
  });
});

describe("Galerías ampliadas de capítulo", () => {
  const titles = (slug: string) =>
    (chapters.find((c) => c.slug === slug)?.gallery ?? []).map((p) => p.caption.split(" — ")[0]);

  it("muestra las fotos de Priss en el orden pedido", () => {
    expect(titles("briss")).toEqual([
      "Fuerza y rodaje",
      "Brazos al viento",
      "Rodar en la historia",
      "Equilibrio monumental",
      "Brillo en el patín",
    ]);
  });

  it("muestra las fotos de Jean en el orden pedido", () => {
    expect(titles("jean")).toEqual([
      "Arte en guardia",
      "Espaldas al bullicio",
      "El detalle en proceso",
      "Cierre de sesión",
      "Fin del trazo",
    ]);
  });

  it("muestra las fotos de Fernando en el orden pedido", () => {
    expect(titles("porto")).toEqual([
      "Testigos de la luna",
      "Mirar lo lejano",
      "Trazar el cielo",
      "El cielo sobre el monumento",
      "El rostro del asombro",
    ]);
  });

  it("muestra las fotos de Luis Lugo en el orden pedido", () => {
    expect(titles("lugo")).toEqual([
      "Voz entre los pasos",
      "Canto y abrigo",
      "La voz de la esquina",
      "Monedas de gratitud",
      "Dulces Sueños",
    ]);
  });

  it("mantiene las cinco fotos de Carlos en el orden solicitado dentro de su galería", () => {
    expect(chapters.find((c) => c.slug === "carlos")?.gallery?.map((p) => p.src)).toEqual([
      "/assets/images/carlos_3.jpg",
      "/assets/images/carlos_4.jpg",
      "/assets/images/carlos_5.jpg",
      "/assets/images/carlos_6.jpg",
      "/assets/images/carlos_7.jpg",
    ]);
  });

  it("usa el video real de Carlos Antonio, no el de muestra", () => {
    expect(chapters.find((c) => c.slug === "carlos")?.video?.youtubeId).toBe("gY8twISp1KQ");
  });

  it("mantiene las fotos de galería fuera del mapa y la portada", () => {
    const galleryIds = chapters.flatMap((c) => (c.gallery ?? []).map((p) => p.id));
    expect(galleryIds.length).toBe(25);
    for (const id of galleryIds) {
      expect(allPhotos.some((p) => p.id === id)).toBe(false);
    }
  });
});

describe("Música de fondo por capítulo", () => {
  it("asigna a cada artista la canción pedida", () => {
    expect(chapters.map((c) => [c.slug, c.bgm.title])).toEqual([
      ["porto", "David Bowie — Space Oddity"],
      ["jean", "Fleetwood Mac — Dreams"],
      ["carlos", "Armonía 10 — Espérame"],
      ["lugo", "Héctor Lavoe — El Cantante"],
      ["briss", "Avril Lavigne — Sk8er Boi"],
    ]);
  });

  it("ningún capítulo conserva una cápsula de sonido de ambiente", () => {
    for (const c of chapters) {
      expect("audio" in c).toBe(false);
    }
  });

  it("usa una canción distinta en cada capítulo", () => {
    expect(new Set(chapters.map((c) => c.bgm.src)).size).toBe(chapters.length);
  });

  it("apunta a canciones que existen", () => {
    for (const c of chapters) {
      const src = c.bgm.src;
      if (src.startsWith("/assets/audio/")) {
        const name = src.replace("/assets/audio/", "");
        const file = resolve(process.cwd(), "public/assets/audio", name);
        expect(existsSync(file), `${c.slug}: falta ${name}`).toBe(true);
      } else {
        // Canción servida desde el almacenamiento de medios: su puntero debe existir.
        const filename = src.split("/").pop() ?? "";
        const pointer = resolve(process.cwd(), "src/assets", `${filename}.asset.json`);
        expect(existsSync(pointer), `${c.slug}: falta el puntero de ${filename}`).toBe(true);
      }
    }
  });
});
