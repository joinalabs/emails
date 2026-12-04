/**
 * Reserva expirada (blueprint space-booking@0.2.0, SB-EMAILS-2): nobody decided before the time asked for; "Pedir de
 * novo" opens the form again when it has a public link.
 */

import type { FC } from "react";
import type { ThemeName } from "../../../../theme/gradient-themes.js";
import type { Brand } from "../../../../theme/types.js";
import { fill, ReservationNotice } from "../ReservationRefused/ReservationNotice.js";

export interface ReservationExpiredCopy {
  /** `{space}`. */
  subject?: string;
  title?: string;
  /** `{firstName}`. */
  greeting?: string;
  /** `{producer}`, `{space}`, `{when}`. */
  body?: string;
  again?: string;
  cta?: string;
}

export interface ReservationExpiredProps {
  theme: ThemeName;
  brand: Brand;
  firstName: string;
  producer: string;
  space: string;
  when: string;
  formUrl?: string;
  copy?: ReservationExpiredCopy;
}

export const reservationExpiredCopy: Required<ReservationExpiredCopy> = {
  subject: "Sua reserva de {space} expirou",
  title: "Reserva expirada",
  greeting: "Olá, {firstName}!",
  body: "Ninguém de {producer} decidiu sua reserva de {space} em {when} até o horário pedido, e ela expirou.",
  again: "Para pedir outro horário, responda o formulário de novo.",
  cta: "Pedir de novo",
};

export const ReservationExpired: FC<ReservationExpiredProps> = ({
  theme,
  brand,
  firstName,
  producer,
  space,
  when,
  formUrl,
  copy,
}) => {
  const c = { ...reservationExpiredCopy, ...copy };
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
      again={c.again}
      formUrl={formUrl}
      cta={c.cta}
    />
  );
};
