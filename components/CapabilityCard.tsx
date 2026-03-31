type CapabilityCardProps = {
  title: string;
  description: string;
};

export default function CapabilityCard({ title, description }: CapabilityCardProps) {
  return (
    <div className="rounded-[18px] border border-white/15 bg-[#161616] p-5 transition hover:border-[#c58aa5]">
      <h5 className="mb-2 text-sm font-semibold text-[#e6c26a] tracking-wide">
        {title}
      </h5>

      <p className="text-sm leading-6 text-neutral-300">
        {description}
      </p>
    </div>
  );
}