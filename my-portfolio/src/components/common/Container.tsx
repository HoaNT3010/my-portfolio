import type { PropsWithChildren } from "react";

export const Container = ({ children }: PropsWithChildren) => {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">{children}</div>
  );
};
