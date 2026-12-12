"use client";

import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IFormInputProps } from "@/types/components/widgets/form.types";
import { LucideIcon, X } from "lucide-react";

interface IFormInputPropsExtended extends IFormInputProps {
  icon: LucideIcon;
}

export default function FormInput({
  name,
  label,
  props,
  icon,
}: IFormInputPropsExtended) {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();

  const { id, className = "" } = props;
  const Icon = icon;

  const error = errors[name]?.message as string | undefined;

  return (
    <div
      className={`group/input flex flex-col items-start gap-1.5 w-full ${className}`}
    >
      <div className="flex gap-1.5">
        <Label htmlFor={id} className="font-semibold text-[#374151]">
          {label}
        </Label>
        {error && (
          <span className="text-xs text-destructive font-medium">{error}</span>
        )}
      </div>
      <div className="relative flex items-center justify-between w-full hover:shadow-[0_0_12px_-3px_rgba(0,0,0,.10)]">
        <Icon className="size-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <Input
          {...register(name)}
          placeholder="Введите данные.."
          {...props}
          className="w-full h-11 pl-10 pr-10 rounded-2xl bg-[#F3F4F6] text-xs font-medium text-[#111827] border border-transparent placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#111827] focus:outline-none transition-all"
        />
        <Button
          variant="link"
          className="absolute right-0 w-10 h-10 opacity-0 group-hover/input:opacity-100 transition-brand"
          onClick={() => setValue(name, "")}
        >
          <X className="size-4 stroke-[1px] stroke-black" />
        </Button>
      </div>
    </div>
  );
}
