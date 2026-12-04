/**
 * The layout both reservation e-mails share (blueprint space-booking@0.2.0): the producer's brand, the title, the
 * greeting, what happened, the reason when there is one, and "Pedir de novo" only when the form has a public link.
 */

import type { FC } from "react";
import { Text } from "react-email";
import {
  EmailDetailList,
  type EmailDetailRow,
  EmailLayout,
  FooterLegal,
  HeaderLogo,
  PrimaryButton,
} from "../../../../components/index.js";
import type { ThemeName } from "../../../../theme/gradient-themes.js";
import type { Brand } from "../../../../theme/types.js";
import { defaultEmailThemeTokens } from "../../../../theme/types.js";

export interface ReservationNoticeProps {
  theme: ThemeName;
  brand: Brand;
  preview: string;
  title: string;
  greeting: string;
  body: string;
  /** The reason row ("Motivo"), when there is one. */
  reason?: { label: string; value: string };
  again: string;
  /** "Pedir de novo": the form's public link; absent, no button. */
  formUrl?: string;
  cta: string;
  producer: string;
}

export const ReservationNotice: FC<ReservationNoticeProps> = ({
  theme,
  brand,
  preview,
  title,
  greeting,
  body,
  reason,
  again,
  formUrl,
  cta,
  producer,
}) => {
  const muted = defaultEmailThemeTokens.mutedTextColor;
  const paragraph = { margin: "0 0 12px", fontSize: "14px", lineHeight: "22px", color: muted };
  const rows: EmailDetailRow[] = reason?.value.trim()
    ? [{ id: "motivo", title: reason.label, value: reason.value.trim() }]
    : [];

  return (
    <EmailLayout previewText={preview}>
      <HeaderLogo brand={brand} theme={theme} headline={producer} />
      <Text style={{ margin: "0 0 16px", fontSize: "20px", fontWeight: 600 }}>{title}</Text>
      <Text style={paragraph}>{greeting}</Text>
      <Text style={paragraph}>{body}</Text>
      {rows.length > 0 && <EmailDetailList rows={rows} sectionStyle={{ margin: "8px 0 16px" }} />}
      <Text style={{ ...paragraph, margin: formUrl ? "0 0 20px" : "0 0 8px" }}>{again}</Text>
      {formUrl && <PrimaryButton href={formUrl} label={cta} theme={theme} />}
      <FooterLegal legalFooter={brand.legalFooter} supportEmail={brand.supportEmail} />
    </EmailLayout>
  );
};

/** `{name}` placeholders, filled. */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (all, key: string) => values[key] ?? all);
