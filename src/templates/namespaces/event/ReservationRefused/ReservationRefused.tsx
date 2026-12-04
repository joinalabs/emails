/**
 * Reserva recusada (blueprint space-booking@0.2.0, SB-EMAILS-1): an Administrador refused the space asked for, with a
 * reason; "Pedir de novo" opens the form again when it has a public link.
 */

import type { FC } from "react";
import type { ThemeName } from "../../../../theme/gradient-themes.js";
import type { Brand } from "../../../../theme/types.js";
import { fill, ReservationNotice } from "./ReservationNotice.js";

export interface ReservationRefusedCopy {
  /** `{space}`. */
  subject?: string;
  title?: string;
  /** `{firstName}`. */
  greeting?: string;
  /** `{producer}`, `{space}`, `{when}`. */
  body?: string;
  reasonLabel?: string;
  again?: string;
  cta?: string;
}

export interface ReservationRefusedProps {
  theme: ThemeName;
  brand: Brand;
  firstName: string;
  producer: string;
  space: string;
  /** The period asked for, in full ("terça-feira, 9 de março de 2027, das 14:00 às 17:00"). */
  when: string;
  reason: string;
  formUrl?: string;
  copy?: ReservationRefusedCopy;
}

export const reservationRefusedCopy: Required<ReservationRefusedCopy> = {
  subject: "Sua reserva de {space} foi recusada",
  title: "Reserva recusada",
  greeting: "Olá, {firstName}!",
  body: "{producer} recusou sua reserva de {space} em {when}.",
  reasonLabel: "Motivo",
  again: "Para pedir outro horário, responda o formulário de novo.",
  cta: "Pedir de novo",
};

export const ReservationRefused: FC<ReservationRefusedProps> = ({
  theme,
  brand,
  firstName,
  producer,
  space,
  when,
  reason,
  formUrl,
  copy,
}) => {
  const c = { ...reservationRefusedCopy, ...copy };
  const values = { firstName, producer, space, when };
  return (
    <ReservationNotice
      theme={theme}
      brand={brand}
      producer={producer}
      preview={fill(c.subject, values)}
      title={c.title}
      greeting={fill(c.greeting, values)}
      body={fill(c.body, values)}
      reason={{ label: c.reasonLabel, value: reason }}
      again={c.again}
      formUrl={formUrl}
      cta={c.cta}
    />
  );
};
