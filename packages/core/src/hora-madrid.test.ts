import { describe, expect, it } from "vitest";
import { diaMadridDe, horaMadridDe } from "./hora-madrid";

const dia = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" });
const hora = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", hour: "2-digit", hourCycle: "h23" });

describe("hora de Madrid a mano", () => {
  it("da lo mismo que el calendario del sistema, hora a hora, de 2025 a 2030", () => {
    const mal: string[] = [];
    for (let t = Date.UTC(2025, 0, 1); t < Date.UTC(2031, 0, 1); t += 3600_000)
      for (const ms of [t - 1, t]) if (diaMadridDe(ms) !== dia.format(ms) || horaMadridDe(ms) !== Number(hora.format(ms))) mal.push(new Date(ms).toISOString());
    expect(mal).toEqual([]);
  });
});
