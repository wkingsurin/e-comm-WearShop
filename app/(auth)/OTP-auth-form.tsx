"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm, FormProvider } from "react-hook-form";
import { stepOneSchema } from "@/lib/validation/step-one.schema";
import { stepTwoSchema } from "@/lib/validation/step-two.schema";
import Form from "@/components/shared/form/form";
import DigitField from "@/components/shared/form/digit-field";
import { Button } from "@/components/ui/button";
import FormInput from "@/components/shared/form/form-input";
import { queryKeys } from "@/lib/react-query/query-keys";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Mail, Pencil, RotateCw, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface IEmail {
  email: string;
}

interface IVerification {
  email: string;
  code: string;
}

type FormDataShape = {
  email: string;
  code: string;
};

export default function OTPAuthForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const [step, setStep] = useState<1 | 2>(1);
  const [userEmail, setUserEmail] = useState<string>("");

  const methods = useForm<FormDataShape>({
    resolver: zodResolver(step === 1 ? stepOneSchema : stepTwoSchema) as any,
    defaultValues: { email: "", code: "" },
  });

  const queryClient = useQueryClient();

  const handleRequestCode = async (data: IEmail) => {
    setServerError(null);

    try {
      const response = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: data.email }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send code");
      }

      setUserEmail(data.email);
      methods.setValue("email", data.email);

      methods.clearErrors();
      setStep(2);
    } catch (err) {
      console.error("[ERROR - handleRequestCode -]:", err);
      setServerError("Something went wrong. Try again.");
    }
  };

  const handleVerifyCode = async (data: IVerification) => {
    setServerError(null);

    const guestCart = localStorage.getItem("user-cart") || "[]";
    const guestFavorites = localStorage.getItem("user-favorites") || "[]";

    const result = await signIn("credentials", {
      email: userEmail,
      code: data.code,
      guestCart: guestCart,
      guestFavorites: guestFavorites,
      redirect: false,
    });

    if (result?.error) {
      setServerError("Invalid or expired verification code");
      return;
    }

    if (result.ok) {
      localStorage.removeItem("user-cart");
      localStorage.removeItem("user-favorites");

      queryClient.clear();

      queryClient.invalidateQueries({ queryKey: queryKeys.favorites });
      queryClient.invalidateQueries({ queryKey: queryKeys.favoritesMap });
      queryClient.invalidateQueries({ queryKey: queryKeys.cart });
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });

      router.push("/");
      router.refresh();
    }
  };

  const onSubmit = async (data: IEmail | IVerification) => {
    if (step === 1) {
      handleRequestCode(data as IEmail);
    } else {
      handleVerifyCode(data as IVerification);
    }
  };

  const handleBackToStepOne = (e: React.MouseEvent) => {
    e.preventDefault();
    setServerError(null);
    methods.setValue("code", "");
    methods.clearErrors();
    setStep(1);
  };

  useEffect(() => {
    console.log(`Form errors in current step:`, methods.formState.errors);
  }, [methods.formState.errors]);

  return (
    <div className="relative flex flex-col gap-5 items-center w-full">
      {serverError && (
        <p className="absolute -top-8 text-red-500 text-center text-sm font-medium">
          {serverError}
        </p>
      )}

      <div className="w-full max-w-[420px] mx-auto my-8">
        <section className="rounded-3xl bg-[#F9FAFB] border border-[#F3F4F6] p-6 sm:p-8">
          <div className="text-center mb-6">
            <h1 className="inline-block text-sm font-extrabold tracking-widest uppercase text-[#111827] mb-4">
              WEAR SHOP
            </h1>

            <div className="mb-5">
              <h1 className="text-xl font-bold tracking-tight text-[#111827]">
                {step === 1 ? "Вход или регистрация" : "Подтверждение"}
              </h1>

              <p className="text-xs text-[#6B7280] mt-1.5 leading-relaxed">
                {step === 1
                  ? "Введите электронную почту — мы отправим одноразовый код для входа без пароля"
                  : "Мы отправили 6-значный код на вашу почту"}
              </p>
            </div>

            {step === 2 && (
              <div className="mb-6 px-3.5 py-2.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#111827] truncate">
                  {userEmail}
                </span>

                <Button
                  type="button"
                  onClick={handleBackToStepOne}
                  className="inline-flex items-center gap-1 h-auto px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[11px] font-semibold text-[#374151] hover:bg-[#E5E7EB] hover:text-[#111827] shrink-0 transition-colors cursor-pointer"
                >
                  <Pencil className="size-3" />
                  <span>Изменить</span>
                </Button>
              </div>
            )}
          </div>

          <FormProvider {...methods}>
            <Form
              onSubmit={methods.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              {step === 1 && (
                <FormInput
                  name="email"
                  label="Почта"
                  props={{
                    id: "email",
                    type: " email",
                    placeholder: "name@example.com",
                  }}
                  icon={Mail}
                />
              )}

              {step === 2 && (
                <div className="flex flex-col items-center">
                  <p className="block text-center text-xs font-semibold text-[#374151] mb-3">
                    Введите код подтверждения
                  </p>
                  <DigitField name="code" />
                </div>
              )}

              <Button
                type="submit"
                className="w-[240px] w-full h-11 px-5 rounded-full bg-[#111827] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F2937] active:scale-[0.99] transition-all cursor-pointer"
              >
                {methods.formState.isSubmitting ? (
                  "Загрузка..."
                ) : step === 1 ? (
                  <>
                    Отправить код <ArrowRight className="size-4" />
                  </>
                ) : (
                  <>
                    Авторизоваться и войти <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>

              {step === 2 && (
                <Button
                  type="button"
                  variant="link"
                  className="inline-flex items-center gap-1.5 h-6 text-xs font-medium text-[#6B7280] hover:text-[#111827] hover:no-underline transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Отправить код повторно через 00:45</span>
                </Button>
              )}
            </Form>
          </FormProvider>

          <div className="mt-6 pt-5 border-t border-[#E5E7EB]/80 space-y-2.5 text-center">
            <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#059669]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Быстрый вход по коду из письма (Email OTP)</span>
            </div>

            <p className="text-[11px] text-[#6B7280] leading-relaxed">
              Продолжая, вы соглашаетесь с{" "}
              <Link
                href="#"
                className="underline underline-offset-2 hover:text-[#111827] transition-colors"
              >
                условиями использования
              </Link>{" "}
              и{" "}
              <Link
                href="#"
                className="underline underline-offset-2 hover:text-[#111827] transition-colors"
              >
                политикой конфиденциальности
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
