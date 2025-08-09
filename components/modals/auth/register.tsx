import React, { Dispatch, SetStateAction, useState } from "react";
import { RenderContent } from "./types";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { signUpStep1Schema, signUpStep2Schema } from "@/lib/validations";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { ArrowRight, Loader2, LogIn, Mail, Send, SendIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GoogleIcon from "@/public/icons/google-icon";
import z from "zod";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";

interface Props {
  setContent: Dispatch<SetStateAction<RenderContent>>;
  setDisabled: Dispatch<SetStateAction<boolean>>;
}
type Step = 1 | 2 | 3;

const Register = ({ setContent, setDisabled }: Props) => {
  const [step, setStep] = useState<Step>(2);
  return (
    <>
      {step === 1 ? (
        <Step1
          setStep={setStep}
          setContent={setContent}
          setDisabled={setDisabled}
        />
      ) : step === 2 ? (
        <Step2 />
      ) : (
        <Step3 />
      )}
    </>
  );
};

export default Register;

interface StepProps {
  setStep: Dispatch<SetStateAction<Step>>;
}
interface Step1Props extends StepProps {
  setContent: Dispatch<SetStateAction<RenderContent>>;
  setDisabled: Dispatch<SetStateAction<boolean>>;
}

function Step1({ setStep, setContent, setDisabled }: Step1Props) {
  const form = useForm<z.infer<typeof signUpStep1Schema>>({
    resolver: zodResolver(signUpStep1Schema),
    defaultValues: {
      email: "",
    },
  });

  const isPending = false;

  function onSubmit(values: z.infer<typeof signUpStep1Schema>) {
    console.log(values);
  }
  return (
    <>
      <DialogHeader className="space-y-2 text-center">
        <DialogTitle className="text-2xl font-bold">
          Ro'yhatdan o'tish
        </DialogTitle>
        <p className="text-sm text-white/70">
          Email va parol bilan yoki ijtimoiy tarmoqlar orqali
        </p>
      </DialogHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <Label className="text-sm text-white/80">Email</Label>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute top-2.5 left-3 h-4 w-4 text-white/50" />
                    <Input
                      placeholder="you@example.com"
                      disabled={isPending}
                      className="w-full rounded-lg border border-white/20 bg-white/10 py-2 pr-4 pl-10 text-white outline-none placeholder:text-white/40 focus:border-white/40"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit button */}
          <Button
            type="submit"
            disabled={isPending}
            variant={"secondary"}
            className="w-full"
          >
            {isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <SendIcon className="h-4 w-4" />
            )}
            Kod yuborish
          </Button>
        </form>
      </Form>

      {/* Separator */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/20" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-[var(--glass-bg)] px-3 text-xs text-white/50 uppercase">
            yoki
          </span>
        </div>
      </div>

      {/* Social login */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button type="button" disabled={isPending} variant={"outline"}>
          <GoogleIcon className="!h-4 !w-4" />
          Google orqali
        </Button>
        <Button type="button" disabled={isPending} variant={"outline"}>
          <Send className="h-4 w-4" />
          Telegram orqali
        </Button>
      </div>

      {/* Register link */}
      <p className="mt-4 text-center text-sm text-white/60">
        Hisobingiz bormi?{" "}
        <button
          disabled={isPending}
          type="button"
          className="text-secondary font-medium hover:underline"
          onClick={() => {
            setContent("login");
          }}
        >
          Kirish
        </button>
      </p>
    </>
  );
}

function Step2() {
  const form = useForm<z.infer<typeof signUpStep2Schema>>({
    resolver: zodResolver(signUpStep2Schema),
    defaultValues: {
      otp: "",
    },
  });

  const isPending = false;

  function onSubmit(values: z.infer<typeof signUpStep2Schema>) {
    console.log(values);
  }
  return (
    <>
      <DialogHeader className="space-y-2 text-center">
        <DialogTitle className="text-2xl font-bold">Kodni kiritish</DialogTitle>
        <p className="text-sm text-white/70">
          Emailingizga 6 ta raqamdan iborat kod jo'natildi
        </p>
      </DialogHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 space-y-4">
          {/* Email */}
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="flex w-full items-center justify-center">
                    <InputOTP
                      disabled={isPending}
                      {...field}
                      maxLength={6}
                      pattern={REGEXP_ONLY_DIGITS}
                      className="w-full"
                    >
                      <InputOTPGroup className="w-full text-white">
                        <InputOTPSlot className="min-w-[80px]" index={0} />
                        <InputOTPSlot className="min-w-[80px]" index={1} />
                        <InputOTPSlot className="min-w-[80px]" index={2} />
                        <InputOTPSlot className="min-w-[80px]" index={3} />
                        <InputOTPSlot className="min-w-[80px]" index={4} />
                        <InputOTPSlot className="min-w-[80px]" index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit button */}
          <Button
            type="submit"
            disabled={isPending}
            variant={"secondary"}
            className="w-full"
          >
            Tekshirish
            {isPending ? (
              <Loader2 className="animate-spin" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
          </Button>
        </form>
      </Form>
    </>
  );
}
function Step3() {
  return <></>;
}
