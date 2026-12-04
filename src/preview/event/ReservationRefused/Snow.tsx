import type { ReservationRefusedProps } from "../../../templates/namespaces/event/ReservationRefused/index.js";
import { ReservationRefused } from "../../../templates/namespaces/event/ReservationRefused/index.js";
import { previewBrandNoLogo } from "../../_fixtures.js";

const previewProps = {
  theme: "Snow",
  brand: previewBrandNoLogo,
  firstName: "Marina",
  producer: "Casa Argila",
  space: "Auditório",
  when: "terça-feira, 9 de março de 2027, das 14:00 às 17:00",
  reason: "O auditório está em reforma nessa semana.",
} satisfies ReservationRefusedProps;

function Email(props: ReservationRefusedProps) {
  return <ReservationRefused {...props} />;
}

export default Object.assign(Email, { PreviewProps: previewProps });
