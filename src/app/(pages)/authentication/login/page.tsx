"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import {useForm} from "react-hook-form"
import { z } from "zod"

const loginSchema = z.object({
    name: z.string().min(1, {message: "Este campo é obrigatório!"}),
    password: z.string().min(8, {message: "A senha Deve ter no Mínimo 8 Caracteres."}),
    remeber: z.boolean()
})

type loginSchema = z.infer<typeof loginSchema>

export default function Login() {

    const { register, handleSubmit, formState: { errors } } = useForm<loginSchema>({
        resolver: zodResolver(loginSchema)
    })

    function onSubmit(data: loginSchema) {
        console.log(data)
    }


  return (
    <div className="min-h-screen flex items-center justify-center px-4 text-foreground">
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-10 items-stretch">
        {/* Lado com texto / branding */}
        <div className="hidden md:flex md:flex-1 md:flex-col md:justify-center md:space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-(--muted-foreground)">
            Nazarene
          </p>
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground">
            Plataforma de gestão com foco em organização.
          </h2>
          <p className="text-sm lg:text-base text-(--muted-foreground) max-w-md">
            Acesse o painel e acompanhe indicadores, equipes e operações em um
            ambiente seguro e profissional.
          </p>
        </div>

        {/* Lado do formulário */}
        <div className="w-full md:flex-1 flex justify-center md:justify-end">
          <div className="w-full max-w-md lg:max-w-lg">
            <div
              className="rounded-3xl border shadow-md bg-(--surface-soft) p-8 md:p-9 space-y-6"
              style={{
                borderColor: "var(--border-subtle)",
              }}
            >
            {/* Cabeçalho */}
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

            {/* Formulário */}
            <form onSubmit={handleSubmit(onSubmit)}  className="space-y-5">
              <div className="flex flex-col space-y-2">
                <label
                  htmlFor="username"
                  className="text-sm font-medium text-(--muted-foreground)"
                >
                  Usuário
                </label>
                <input
                  type="text"
                  placeholder="exemplo"
                  className={errors.name ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-(--muted-foreground) outline-none transition-all focus:ring-2 focus:ring-(--danger) focus:border-(--danger)" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-(--muted-foreground) outline-none transition-all focus:ring-2 focus:ring-(--primary) focus:border-(--primary)"}
                  style={{
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "var(--border-subtle)"
                  }}
                  {...register("name")}
                />
                {errors.name && (
                    <span className="text-xs text-(--danger)">{errors.name.message}</span>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-(--muted-foreground)"
                >
                  Senha (min. 8 caracteres)
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className={errors.password ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-(--muted-foreground) outline-none transition-all focus:ring-2 focus:ring-(--danger) focus:border-(--danger)" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-(--muted-foreground) outline-none transition-all focus:ring-2 focus:ring-(--primary) focus:border-(--primary)"}
                  style={{
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "var(--border-subtle)"
                  }}
                  {...register("password")}
                />
                {errors.password && (
                    <span className="text-xs text-(--danger)">{errors.password.message}</span>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-(--muted-foreground)">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border border-(--border-subtle) bg-transparent text-(--primary)"
                    defaultChecked
                    {...register("remeber")}
                  />
                  <label htmlFor="remember">Lembrar-me</label>
                </div>
                <a
                  href="#"
                  className="font-medium text-(--primary) hover:underline"
                >
                  Esqueceu a senha?
                </a>
              </div>

              <button
                type="submit"
                className="w-full font-semibold rounded-xl py-2.5 px-4 text-sm tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--primary) text-white bg-(--primary) hover:bg-(--primary)/90 cursor-pointer"
                style={{
                  boxShadow: "var(--glow-primary)"
                }}
              >
                Entrar
              </button>
            </form>

            {/* Rodapé */}
            <div className="pt-2 text-center text-sm text-(--muted-foreground)">
              <span>Não tem uma conta? </span>
              <a
                href="/authentication/register"
                className="font-medium text-(--accent-foreground) hover:underline"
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