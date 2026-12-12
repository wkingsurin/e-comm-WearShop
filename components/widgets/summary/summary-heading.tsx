export default function SummaryHeading({ title }: { title: string }) {
  return (
    <div className="flex justify-between leading-5">
      <span className="uppercase font-medium tracking-wide text-[#6B7280] text-xs">
        {title}
      </span>
    </div>
  );
}
