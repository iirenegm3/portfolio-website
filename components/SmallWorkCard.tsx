type SmallWorkCardProps = {
  title: string;
  description: string;
};

export default function SmallWorkCard({ title, description }: SmallWorkCardProps) {
  return (
    <div className="rounded-[18px] border border-white/10 bg-[#141414] p-5 transition hover:border-[#c58aa5]">
      <h5 className="mb-2 text-sm font-semibold text-white">
        {title}
      </h5>

      <p className="text-sm text-neutral-400 leading-6">
        {description}
      </p>
    </div>
  );
}