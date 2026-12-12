import { IDashboardWrapperProps } from "@/types/components/shared/shared.types";

export default function DashboardWrapper({
  className = "",
  children,
}: IDashboardWrapperProps) {
  return (
    <div
      className={`flex flex-col gap-4 w-full rounded-xl bg-white transition-brand ${className}`}
    >
      {children}
    </div>
  );
}
