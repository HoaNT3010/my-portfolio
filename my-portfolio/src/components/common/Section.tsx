import type { PropsWithChildren } from "react";
import { Container } from "./Container";

type SectionProps = PropsWithChildren<{ id?: string }>;

export const Section = ({ id, children }: SectionProps) => {
  return (
    <section id={id} className="py-24 lg:py-32">
      <Container>{children}</Container>
    </section>
  );
};
