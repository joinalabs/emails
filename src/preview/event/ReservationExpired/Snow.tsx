import type { ReservationExpiredProps } from "../../../templates/namespaces/event/ReservationExpired/index.js";
import { ReservationExpired } from "../../../templates/namespaces/event/ReservationExpired/index.js";
import { previewBrandNoLogo } from "../../_fixtures.js";

const previewProps = {
  theme: "Snow",
  brand: previewBrandNoLogo,
  firstName: "Marina",
  producer: "Casa Argila",
  space: "Auditório",
  when: "terça-feira, 9 de março de 2027, das 14:00 às 17:00",
} satisfies ReservationExpiredProps;

function Email(props: ReservationExpiredProps) {
  return <ReservationExpired {...props} />;
}

export default Object.assign(Email, { PreviewProps: previewProps });
