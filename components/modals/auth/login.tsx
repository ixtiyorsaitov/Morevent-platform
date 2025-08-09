"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { LockIcon, LogIn, Mail, Send } from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";
import { RenderContent } from "./types";
import { Label } from "@/components/ui/label";
import GoogleIcon from "@/public/icons/google-icon";
import { signInSchema } from "@/lib/validations";

interface Props {
  setDisabled: Dispatch<SetStateAction<boolean>>;
  setContent: Dispatch<SetStateAction<RenderContent>>;
}

const Login = ({ setDisabled, setContent }: Props) => {
  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isPending = false

  function onSubmit(values: z.infer<typeof signInSchema>) {
    console.log(values);
  }

  return (
    <>
      <DialogHeader className="space-y-2 text-center">
        <DialogTitle className="text-2xl font-bold">Kirish</DialogTitle>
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

          {/* Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <Label className="text-sm text-white/80">Parol</Label>
                <FormControl>
                  <div className="relative">
                    <LockIcon className="absolute top-2.5 left-3 h-4 w-4 text-white/50" />
                    <Input
                      type="password"
                      placeholder="•••••••••"
                      disabled={isPending}
                      className="w-full rounded-lg border border-white/20 bg-white/10 py-2 pr-4 pl-10 text-white outline-none placeholder:text-white/40 focus:border-white/40"
                      {...field}
                    />
                  </div>
                </FormControl>
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-secondary text-xs hover:underline"
                    onClick={() => setContent("forgotpassword")}
                  >
                    Parolni unutdingizmi?
                  </button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Kirish tugmasi */}
          <Button
            type="submit"
            disabled={isPending}
            variant={"secondary"}
            className="w-full"
          >
            <LogIn className="h-4 w-4" />
            Kirish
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
        Akkauntingiz yo‘qmi?{" "}
        <button
          type="button"
          className="text-secondary font-medium hover:underline"
          onClick={() => {
            setContent("register");
          }}
        >
          Ro‘yxatdan o‘tish
        </button>
      </p>
    </>
  );
};

export default Login;
