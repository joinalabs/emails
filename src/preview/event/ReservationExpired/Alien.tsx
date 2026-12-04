import type { ReservationExpiredProps } from "../../../templates/namespaces/event/ReservationExpired/index.js";
import { ReservationExpired } from "../../../templates/namespaces/event/ReservationExpired/index.js";
import { previewBrand } from "../../_fixtures.js";

const previewProps = {
  theme: "Alien",
  brand: previewBrand,
  firstName: "Marina",
  producer: "Casa Argila",
  space: "Auditório",
  when: "terça-feira, 9 de março de 2027, das 14:00 às 17:00",
  formUrl: "https://casa-argila.joina.space/f/9yQ2Lk0vX4",
} satisfies ReservationExpiredProps;

function Email(props: ReservationExpiredProps) {
  return <ReservationExpired {...props} />;
}

export default Object.assign(Email, { PreviewProps: previewProps });
