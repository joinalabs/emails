/**
 * Every template, rendered from its previews: none carries the previous company's brand (blueprint emails@0.1.0,
 * EM-EMAILS-4), and the exported workflow message is current.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import type { FC } from "react";
import { render } from "../src/render.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });

const FORMER_BRAND = /iventou/i;

test("no source file names the former brand", () => {
  for (const f of [...files(join(root, "src")), ...files(join(root, "exports"))]) {
    assert.doesNotMatch(readFileSync(f, "utf8"), FORMER_BRAND, f);
  }
});

const previews = files(join(root, "src/preview")).filter((f) => f.endsWith(".tsx"));

test("every preview renders without the former brand", async () => {
  assert.ok(previews.length > 20);
  for (const f of previews) {
    const mod = (await import(f)) as { default: FC<object> & { PreviewProps: object } };
    const Email = mod.default;
    const html = await render(<Email {...Email.PreviewProps} />);
    assert.ok(html.includes("<html"), f);
    assert.doesNotMatch(html, FORMER_BRAND, f);
  }
});

test("the workflow message's export is current and keeps its fields", () => {
  execFileSync(process.execPath, [
    "--import",
    "tsx",
    join(root, "scripts/export-workflow-message.tsx"),
    "--check",
  ]);
  const html = readFileSync(join(root, "exports/workflow-message.html"), "utf8");
  for (const field of [
    "{{.Body}}",
    "{{.UnsubscribeURL}}",
    "{{if .LogoURL}}",
    "{{.MarkColor}}",
    "{{.Initial}}",
  ]) {
    assert.ok(html.includes(field), field);
  }
});

test("the reservation e-mails: the reason, and Pedir de novo only with the form's link (space-booking@0.2.0)", async () => {
  const { ReservationRefused, ReservationExpired } = await import(
    "../src/templates/namespaces/event/index.js"
  );
  const { previewBrandNoLogo: brand } = await import("../src/preview/_fixtures.js");
  const base = {
    theme: "Snow" as const,
    brand,
    firstName: "Marina",
    producer: "Casa Argila",
    space: "Auditório",
    when: "terça-feira, 9 de março de 2027, das 14:00 às 17:00",
  };
  const url = "https://casa-argila.joina.space/f/9yQ2Lk0vX4";
  const refused = await render(<ReservationRefused {...base} reason="Em reforma." formUrl={url} />);
  assert.match(refused, /Reserva recusada/);
  assert.match(
    refused,
    /Casa Argila recusou sua reserva de Auditório em terça-feira, 9 de março de 2027/,
  );
  assert.match(refused, /Em reforma\./);
  assert.ok(refused.includes(url));
  assert.match(refused, /Pedir de novo/);
  const noLink = await render(<ReservationRefused {...base} reason="Em reforma." />);
  assert.doesNotMatch(noLink, /Pedir de novo/);

  const expired = await render(<ReservationExpired {...base} />);
  assert.match(expired, /Reserva expirada/);
  assert.match(expired, /Ninguém de Casa Argila decidiu sua reserva de Auditório/);
  assert.doesNotMatch(expired, /Pedir de novo/);
  assert.doesNotMatch(expired, /Motivo/);
});
