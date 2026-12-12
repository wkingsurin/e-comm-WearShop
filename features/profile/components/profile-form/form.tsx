import FormInput from "@/components/shared/form/form-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ProfileSchema, ProfileValues } from "./profile.schema";
import FormProvider from "@/components/shared/form/form-provider";
import { Button } from "@/components/ui/button";
import { useUpdateProfile } from "../../hooks/use-update-profile";
import { Check, Info, Mail, User } from "lucide-react";

export default function ProfileForm({
  initialValues,
}: {
  initialValues: {
    name: string;
    email: string;
  };
}) {
  const { mutate: updateProfile } = useUpdateProfile();

  const form = useForm<ProfileValues>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: initialValues,
  });

  const onSubmit = (values: ProfileValues) => {
    updateProfile({ ...values });
  };

  return (
    <FormProvider form={form} onSubmit={onSubmit} className="space-y-4">
      <div className="flex flex-col gap-3 w-full">
        <FormInput
          name="name"
          label="Имя"
          props={{ id: "name", type: "text" }}
          icon={User}
        />
        <div>
          <FormInput
            name="email"
            label="Почта"
            props={{ id: "email", type: "text" }}
            icon={Mail}
          />
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#6B7280]">
            <Info className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
            <span>Используется для входа по одноразовому коду (Email OTP)</span>
          </div>
        </div>
      </div>
      <div className="w-full pt-4 mt-2 border-t border-[#F3F4F6] flex items-center justify-end gap-2.5">
        <Button
          type="submit"
          className="h-10 px-5 rounded-full bg-[#111827] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#1F2937] transition-colors cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Сохранить</span>
        </Button>
      </div>
    </FormProvider>
  );
}
