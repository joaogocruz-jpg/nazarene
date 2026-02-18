"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(8, {
    message: "A senha deve ter no mínimo 8 caracteres.",
  }),
  remeber: z.boolean(),
});

type LoginSchema = z.infer<typeof loginSchema>;

export default function Login() {
  const { register, handleSubmit, formState: { errors } } =
    useForm<LoginSchema>({
      resolver: zodResolver(loginSchema),
    });

  const brandingRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Branding animation
      if (brandingRef.current) {
        tl.from(brandingRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
        });
      }

      // Card animation
      if (cardRef.current) {
        tl.from(
          cardRef.current,
          {
            y: 30,
            opacity: 0,
            scale: 0.98,
            duration: 0.8,
          },
          "-=0.4"
        );
      }
    });

    return () => ctx.revert();
  }, []);

  function onSubmit(data: LoginSchema) {
    alert("Logando")
    console.log(data);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 text-foreground bg-background">
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-10 items-stretch">

        {/* Branding */}
        <div
          ref={brandingRef}
          className="hidden md:flex md:flex-1 md:flex-col md:justify-center md:space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-(--muted-foreground)">
            Nazarene
          </p>

          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground">
            Plataforma de{" "}
            <b className="text-(--primary)">gestão</b> com foco em{" "}
            <b className="text-(--primary)">organização.</b>
          </h2>

          <p className="text-sm lg:text-base text-(--muted-foreground) max-w-md">
            Acesse o painel e acompanhe indicadores, equipes e operações em um
            ambiente seguro e profissional.
          </p>
        </div>

        {/* Form */}
        <div className="w-full md:flex-1 flex justify-center md:justify-end">
          <div className="w-full max-w-md lg:max-w-lg">

            <div
              ref={cardRef}
              className="rounded-3xl border shadow-md bg-(--surface-soft) p-8 md:p-9 space-y-6"
              style={{
                borderColor: "var(--border-subtle)",
              }}
            >
              {/* Header */}
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-(--muted-foreground)">
                  Nazarene
                </p>
                <h1 className="text-3xl font-semibold text-foreground">
                  Login
                </h1>
                <p className="text-sm text-(--muted-foreground)">
                  Acesse sua conta para continuar.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                {/* email */}
                <div className="flex flex-col space-y-2">
                  <label className="text-sm font-medium text-(--muted-foreground)">
                    E-mail
                  </label>
                  <input
                    type="email"
                    placeholder="e-mail@exemplo.com"
                    className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none transition-all focus:ring-2 ${
                      errors.email
                        ? "focus:ring-(--danger) focus:border-(--danger)"
                        : "focus:ring-(--primary) focus:border-(--primary)"
                    }`}
                    style={{
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: "var(--border-subtle)",
                    }}
                    {...register("email")}
                  />
                  {errors.email && (
                    <span className="text-xs text-(--danger)">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Password */}
                <div className="flex flex-col space-y-2">
                  <label className="text-sm font-medium text-(--muted-foreground)">
                    Senha
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none transition-all focus:ring-2 ${
                      errors.password
                        ? "focus:ring-(--danger) focus:border-(--danger)"
                        : "focus:ring-(--primary) focus:border-(--primary)"
                    }`}
                    style={{
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: "var(--border-subtle)",
                    }}
                    {...register("password")}
                  />
                  {errors.password && (
                    <span className="text-xs text-(--danger)">
                      {errors.password.message}
                    </span>
                  )}
                </div>

                {/* Remember */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-(--muted-foreground)">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4"
                      {...register("remeber")}
                    />
                    <label>Lembrar-me</label>
                  </div>
                  <a
                    href="#"
                    className="font-medium text-(--primary) hover:underline"
                  >
                    Esqueceu a senha?
                  </a>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="w-full font-semibold rounded-xl py-2.5 px-4 text-sm transition hover:opacity-90 text-white bg-(--primary) cursor-pointer"
                  style={{ boxShadow: "var(--glow-primary)" }}
                >
                  Entrar
                </button>
              </form>

              {/* Footer */}
              <div className="pt-2 text-center text-sm text-(--muted-foreground)">
                <span>Não tem uma conta? </span>
                <a
                  href="/authentication/register"
                  className="font-medium text-(--primary) hover:underline"
                >
                  Criar conta
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}