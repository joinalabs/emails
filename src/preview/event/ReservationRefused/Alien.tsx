import type { ReservationRefusedProps } from "../../../templates/namespaces/event/ReservationRefused/index.js";
import { ReservationRefused } from "../../../templates/namespaces/event/ReservationRefused/index.js";
import { previewBrand } from "../../_fixtures.js";

const previewProps = {
  theme: "Alien",
  brand: previewBrand,
  firstName: "Marina",
  producer: "Casa Argila",
  space: "Auditório",
  when: "terça-feira, 9 de março de 2027, das 14:00 às 17:00",
  reason: "O auditório está em reforma nessa semana.",
  formUrl: "https://casa-argila.joina.space/f/9yQ2Lk0vX4",
} satisfies ReservationRefusedProps;

function Email(props: ReservationRefusedProps) {
  return <ReservationRefused {...props} />;
}

export default Object.assign(Email, { PreviewProps: previewProps });
