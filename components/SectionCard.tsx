import { ReactNode } from "react";

type SectionCardProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export default function SectionCard({
  id,
  children,
  className = "",
}: SectionCardProps) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-5xl rounded-[28px] border border-white/20 bg-[#121212] px-6 py-12 shadow-[0_10px_30px_rgba(0,0,0,0.6)] md:px-10 md:py-14 ${className}`}
    >
      {children}
    </section>
  );
}