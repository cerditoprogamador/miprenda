"use client";

import { AlertTriangle, MessageCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  TRAMOS_CANTIDAD,
  buscarColor,
  buscarPrenda,
  buscarTamanio,
  buscarTecnica,
  buscarUbicacion,
} from "@/lib/catalogo";
import { linkWhatsApp } from "@/lib/negocio";
import { capturarUtm, leerUtm, origenLegible } from "@/lib/utm";
import { PasosWizard, type DefinicionPaso } from "./PasosWizard";
import { PasoPrenda } from "./PasoPrenda";
import { PasoCantidad } from "./PasoCantidad";
import { PasoTecnica } from "./PasoTecnica";
import { PasoColorUbicacion } from "./PasoColorUbicacion";
import { PasoContacto } from "./PasoContacto";
import { Resumen } from "./Resumen";
import { DATOS_INICIALES, type DatosPedido, type EstadoEnvio } from "./tipos";

const REGEX_CONTACTO = /^(\+?\d[\d\s()-]{6,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/;

/**
 * Wizard de presupuesto de 5 pasos. Reemplaza el formulario largo de 10
 * campos del sitio actual, que en móvil no era usable (grilla fija de 2
 * columnas, sin ningún `@media`).
 */
export function Cotizador() {
  const [datos, setDatos] = useState<DatosPedido>(DATOS_INICIALES);
  const [pasoActual, setPasoActual] = useState(1);
  const [estadoEnvio, setEstadoEnvio] = useState<EstadoEnvio>("inactivo");
  const [errorArchivo, setErrorArchivo] = useState<string | null>(null);

  useEffect(() => {
    capturarUtm();
  }, []);

  function onChange(parcial: Partial<DatosPedido>) {
    setDatos((prev) => ({ ...prev, ...parcial }));
  }

  const sinLogo = datos.tecnica === "sin_personalizacion";
  const contactoValido =
    datos.contacto.trim().length > 0 && REGEX_CONTACTO.test(datos.contacto.trim());

  const pasos: DefinicionPaso[] = useMemo(
    () => [
      {
        id: "prenda",
        titulo: "¿Qué prenda necesitás?",
        corto: "Prenda",
        completo: datos.prenda !== "" && datos.tipoPrenda !== "",
        contenido: <PasoPrenda datos={datos} onChange={onChange} />,
      },
      {
        id: "cantidad",
        titulo: "¿Cuántas unidades?",
        corto: "Cantidad",
        completo: datos.tramo !== "",
        contenido: <PasoCantidad datos={datos} onChange={onChange} />,
      },
      {
        id: "tecnica",
        titulo: "¿Con qué técnica va el logo?",
        corto: "Técnica",
        completo: datos.tecnica !== "",
        contenido: <PasoTecnica datos={datos} onChange={onChange} />,
      },
      {
        id: "color",
        titulo: "Color y ubicación del logo",
        corto: "Color",
        completo:
          datos.color !== "" && (sinLogo || (datos.ubicacion !== "" && datos.tamanio !== "")),
        contenido: <PasoColorUbicacion datos={datos} onChange={onChange} />,
      },
      {
        id: "contacto",
        titulo: "¿Cómo te contactamos?",
        corto: "Contacto",
        completo: datos.empresa.trim() !== "" && contactoValido,
        contenido: (
          <PasoContacto
            datos={datos}
            onChange={onChange}
            errorArchivo={errorArchivo}
            onErrorArchivo={setErrorArchivo}
          />
        ),
      },
    ],
    [datos, sinLogo, contactoValido, errorArchivo],
  );

  const tramo = TRAMOS_CANTIDAD.find((t) => t.value === datos.tramo);
  const prenda = buscarPrenda(datos.prenda);
  const tecnica = buscarTecnica(datos.tecnica);
  const color = buscarColor(datos.color);
  const ubicacion = buscarUbicacion(datos.prenda, datos.ubicacion);
  const tamanio = buscarTamanio(datos.tamanio);

  const mensajeWhatsAppFallback = [
    "Hola, quiero pedir presupuesto (intenté por el formulario y no se pudo enviar):",
    prenda && `- Prenda: ${prenda.label}${datos.tipoPrenda ? ` (${datos.tipoPrenda})` : ""}`,
    tramo && `- Cantidad: ${tramo.label} unidades`,
    tecnica && `- Técnica: ${tecnica.label}`,
    color && `- Color: ${color.label}`,
    ubicacion && `- Ubicación: ${ubicacion.label}`,
    tamanio && `- Tamaño logo: ${tamanio.label}`,
    `- Empresa: ${datos.empresa || "-"}`,
    `- Contacto: ${datos.contacto || "-"}`,
    datos.observaciones && `- Observaciones: ${datos.observaciones}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function enviar() {
    setEstadoEnvio("enviando");

    try {
      const utm = leerUtm();
      const cuerpo = new FormData();
      Object.entries(datos).forEach(([clave, valor]) => {
        if (clave === "logoFile") return;
        cuerpo.append(clave, String(valor ?? ""));
      });
      if (datos.logoFile) cuerpo.append("logo", datos.logoFile);
      cuerpo.append("prendaLabel", prenda?.label ?? datos.prenda);
      cuerpo.append("origen", origenLegible(utm));
      cuerpo.append("utm", JSON.stringify(utm));

      const respuesta = await fetch("/api/cotizar", {
        method: "POST",
        body: cuerpo,
      });

      // El bug del sitio actual: nunca chequeaba `response.ok`, así que un
      // 500 del servidor igual mostraba "Solicitud recibida" y el lead se
      // perdía en silencio. Acá un status que no sea 2xx cae al catch.
      if (!respuesta.ok) {
        throw new Error(`La API respondió ${respuesta.status}`);
      }

      setEstadoEnvio("exito");
    } catch (error) {
      console.error("Error al enviar el presupuesto:", error);
      setEstadoEnvio("error");
    }
  }

  if (estadoEnvio === "exito") {
    return <Resumen datos={datos} tramoUnidades={tramo ? { min: tramo.min, max: tramo.max } : null} />;
  }

  return (
    <div>
      <PasosWizard
        pasos={pasos}
        pasoActual={pasoActual}
        onCambioPaso={setPasoActual}
        onFinalizar={enviar}
        enviando={estadoEnvio === "enviando"}
        textoFinal="Solicitar presupuesto"
      />

      {estadoEnvio === "error" && (
        <div
          role="alert"
          className="mt-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="flex items-start gap-2 text-sm text-red-800">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            No pudimos enviar el formulario. Podés reintentar o escribirnos
            directo por WhatsApp con los datos ya cargados.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={enviar}
              className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-100"
            >
              Reintentar
            </button>
            <a
              href={linkWhatsApp(mensajeWhatsAppFallback)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-tinta)] px-4 py-2 text-sm font-semibold text-[var(--color-crema)] hover:bg-[var(--color-marca-fuerte)] hover:text-[var(--color-tinta)]"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}

      <a
        href={linkWhatsApp("Hola, quiero pedir presupuesto para uniformes de mi empresa.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-borde)] px-4 py-3 text-sm font-semibold text-[var(--color-tinta)] transition-colors hover:bg-[var(--color-crema-honda)] sm:w-auto"
      >
        <MessageCircle className="size-4" />
        Preferís hablar directo por WhatsApp
      </a>
    </div>
  );
}
