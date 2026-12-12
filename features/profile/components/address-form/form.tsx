import FormInput from "@/components/shared/form/form-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AddressSchema, AddressValues } from "./address.schema";
import FormProvider from "@/components/shared/form/form-provider";
import { Button } from "@/components/ui/button";
import useUpdateAddress from "../../hooks/use-update-address";
import { Check, Globe, MapPin, MapPinHouse, PackageCheck } from "lucide-react";

export default function AddressForm({
  initialValues,
}: {
  initialValues: {
    recipient: string;
    country: string;
    city: string;
    street: string;
    postalCode: string;
    phone?: string;
  };
}) {
  const { mutate: updateAddress } = useUpdateAddress();

  const form = useForm<AddressValues>({
    resolver: zodResolver(AddressSchema),
    defaultValues: initialValues,
  });

  const onSubmit = (values: AddressValues) => {
    updateAddress(values);
  };

  return (
    <FormProvider
      form={form}
      onSubmit={onSubmit}
      className="flex flex-col gap-5 items-end"
    >
      <div className="grid grid-cols-2 gap-3 w-full">
        <FormInput
          name="street"
          label="Улица"
          props={{ id: "street", type: "text", className: "col-span-2" }}
          icon={MapPinHouse}
        />
        <FormInput
          name="country"
          label="Страна"
          props={{ id: "country", type: "text" }}
          icon={Globe}
        />
        <FormInput
          name="postalCode"
          label="Почтовый индекс"
          props={{
            id: "postalCode",
            type: "text",
          }}
          icon={PackageCheck}
        />
        <FormInput
          name="city"
          label="Город"
          props={{ id: "city", type: "text", className: "col-span-2" }}
          icon={MapPin}
        />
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
