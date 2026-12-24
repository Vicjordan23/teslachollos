"use client";

import { useState } from "react";

const euros = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const num = (v: string) => {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

function Campo({ id, etiqueta, valor, onCambio, ayuda }: { id: string; etiqueta: string; valor: string; onCambio: (v: string) => void; ayuda?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {etiqueta}
      </label>
      <input id={id} inputMode="decimal" value={valor} onChange={(e) => onCambio(e.target.value)} className="rounded-lg border border-borde bg-fondo px-3 py-2" />
      {ayuda && <span className="text-xs text-texto-suave">{ayuda}</span>}
    </div>
  );
}

/**
 * Calculadora de coste mensual de carga en casa frente a un coche de gasolina. Los valores iniciales son de ejemplo y se
 * pueden cambiar: no son datos oficiales de ningún modelo, tarifa ni gasolinera.
 */
export function CalculadoraCarga() {
  const [km, setKm] = useState("1200");
  const [consumo, setConsumo] = useState("16");
  const [kwh, setKwh] = useState("0,15");
  const [litros, setLitros] = useState("6,5");
  const [gasolina, setGasolina] = useState("1,55");

  const kwhMes = (num(km) * num(consumo)) / 100;
  const costeEv = kwhMes * num(kwh);
  const costeGas = (num(km) * num(litros)) / 100 * num(gasolina);
  const ahorro = costeGas - costeEv;

  return (
    <section aria-label="Calculadora de coste de carga" className="flex ancho-texto flex-col gap-4 rounded-xl border border-borde bg-superficie p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Campo id="km" etiqueta="Kilómetros al mes" valor={km} onCambio={setKm} />
        <Campo id="consumo" etiqueta="Consumo de tu Tesla (kWh/100 km)" valor={consumo} onCambio={setConsumo} ayuda="Míralo en el ordenador de a bordo; cambia con la velocidad y el frío." />
        <Campo id="kwh" etiqueta="Precio del kWh en casa (€)" valor={kwh} onCambio={setKwh} ayuda="Mira tu factura: depende de tu tarifa y de la hora de carga." />
        <Campo id="litros" etiqueta="Gasolina: consumo (l/100 km)" valor={litros} onCambio={setLitros} />
        <Campo id="gasolina" etiqueta="Gasolina: precio del litro (€)" valor={gasolina} onCambio={setGasolina} />
      </div>
      <div aria-live="polite" className="grid gap-3 sm:grid-cols-3">
        <p className="rounded-lg bg-fondo p-3">
          <span className="block text-sm text-texto-suave">Energía al mes</span>
          <b className="text-xl">{Math.round(kwhMes)} kWh</b>
        </p>
        <p className="rounded-lg bg-fondo p-3">
          <span className="block text-sm text-texto-suave">Carga en casa</span>
          <b className="text-xl">{euros(costeEv)}</b>
        </p>
        <p className="rounded-lg bg-fondo p-3">
          <span className="block text-sm text-texto-suave">Misma ruta con gasolina</span>
          <b className="text-xl">{euros(costeGas)}</b>
        </p>
      </div>
      <p className="text-sm">
        {ahorro > 0 ? (
          <>
            Con estos datos, cargar en casa sale unos <b>{euros(ahorro)} al mes</b> más barato (<b>{euros(ahorro * 12)} al año</b>).
          </>
        ) : (
          <>Con estos datos, la gasolina no sale más cara: prueba con tu precio real del kWh.</>
        )}{" "}
        Los valores de partida son un ejemplo para que veas cómo funciona; pon los tuyos. No incluye carga en cargadores públicos, mantenimiento ni impuestos.
      </p>
    </section>
  );
}
