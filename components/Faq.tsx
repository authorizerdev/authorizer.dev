import { FAQ_ITEMS } from "../constants/faq";
import { FaqList, Section } from "./ui";

export default function Faq() {
  return (
    <Section id="faq" title="Frequently asked questions">
      <FaqList items={FAQ_ITEMS} />
    </Section>
  );
}
