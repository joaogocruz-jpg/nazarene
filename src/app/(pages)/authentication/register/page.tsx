"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";


const createSchema = z.object({
    first_name: z.string().min(2, { message: "Mínimo 2 caracteres" }),
    last_name: z.string().min(2, { message: "Mínimo 2 caracteres" }),
    birth_date: z.string().min(1, { message: "Data de nascimento obrigatória" }),
    email: z.string().email("E-mail inválido"),
    phone: z.string().min(10, { message: "Telefone inválido" }),
    password: z.string().min(8, { message: "Mínimo 8 caracteres" }),
    confirm_password: z.string().min(8, { message: "Mínimo 8 caracteres" }),
    terms: z.boolean().refine(val => val === true, { message: "Aceite os termos para continuar" })
}).refine((data) => data.password === data.confirm_password, {
    message: "As senhas não coincidem",
    path: ["confirm_password"],
})

type CreateSchema = z.infer<typeof createSchema>

export default function Register() {
    const formRef = useRef<HTMLFormElement>(null);
    const { register, handleSubmit, formState: { errors }, trigger, setValue, watch } = useForm<CreateSchema>({
        resolver: zodResolver(createSchema) as any,
        defaultValues: { first_name: "", last_name: "", birth_date: "", email: "", phone: "", password: "", confirm_password: "", terms: false }
    })

    const phoneValue = watch("phone");

    // Máscara para telefone
    const formatPhone = (value: string) => {
        const cleaned = value.replace(/\D/g, "");
        const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);
        if (match) {
            return `(${match[1]}) ${match[2]}-${match[3]}`;
        }
        const matchPartial = cleaned.match(/^(\d{2})(\d{0,5})(\d{0,4})$/);
        if (matchPartial) {
            if (matchPartial[3]) {
                return `(${matchPartial[1]}) ${matchPartial[2]}-${matchPartial[3]}`;
            } else if (matchPartial[2]) {
                return `(${matchPartial[1]}) ${matchPartial[2]}`;
            } else if (matchPartial[1]) {
                return `(${matchPartial[1]}`;
            }
        }
        return value;
    };

    useEffect(() => {
        if (phoneValue !== undefined) {
            const formatted = formatPhone(phoneValue);
            if (formatted !== phoneValue) {
                setValue("phone", formatted);
            }
        }
    }, [phoneValue, setValue]);

    function onDataSubmit(data: CreateSchema) {
        alert("ENVIADO!")
        console.log(data)
    }

    const brandingRef = useRef<HTMLDivElement>(null);
    const formCardRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
        // Branding elements animation
        if (brandingRef.current) {
          const elements = brandingRef.current.children;
    
          tl.from(elements, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          });
        }
    
        // Form animation
        if (formCardRef.current) {
          tl.from(
            formCardRef.current,
            {
              y: 30,
              opacity: 0,
              scale: 0.98,
              duration: 0.8,
            },
            "-=0.4" // começa um pouco antes da anterior terminar
          );
        }
      });
    
      return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen w-full bg-background">
          <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col md:flex-row">
      
            {/* Lado esquerdo (branding) */}
            <div className="hidden md:flex md:w-1/2 flex-col justify-center px-12 py-16" ref={brandingRef}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Nazarene
              </p>
      
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                Crie sua conta e faça parte da{" "}
                <span className="text-primary">Família Nazareno!</span>
              </h2>
      
              <p className="mt-6 max-w-md text-muted-foreground">
                Junte-se à plataforma e tenha acesso a ferramentas de gestão
                profissional para equipes e operações.
              </p>
            </div>
      
            {/* Lado direito (form) */}
            <div className="flex w-full md:w-1/2 items-start md:items-center justify-center px-6 py-10 md:px-12">
              <div className="w-full max-w-md">
      
                <div className="rounded-2xl border bg-(--surface-soft) p-6 shadow-lg md:p-8" ref={formCardRef}>
      
                  {/* Cabeçalho */}
                  <div className="mb-6 space-y-1">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      Nazarene
                    </p>
                    <h1 className="text-2xl font-semibold">
                      Criar Conta
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      Preencha os dados abaixo para se registrar.
                    </p>
                  </div>
      
                  {/* Formulário */}
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit(onDataSubmit)}
                    className="space-y-5"
                    noValidate
                  >
      
                    <div className="grid grid-cols-2 gap-3">
      
                      {/* Nome */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Nome
                        </label>
                        <input
                          type="text"
                          placeholder="Seu Nome aqui"
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.first_name
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("first_name")}
                        />
                        {errors.first_name && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.first_name.message}
                          </span>
                        )}
                      </div>
      
                      {/* Sobrenome */}
                      <div className="flex flex-col">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Sobrenome
                        </label>
                        <input
                          type="text"
                          placeholder="Seu Sobrenome"
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.last_name
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("last_name")}
                        />
                        {errors.last_name && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.last_name.message}
                          </span>
                        )}
                      </div>
      
                      {/* Data */}
                      <div className="flex flex-col col-span-2">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Data de Nascimento
                        </label>
                        <input
                          type="date"
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.birth_date
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("birth_date")}
                        />
                        {errors.birth_date && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.birth_date.message}
                          </span>
                        )}
                      </div>
      
                      {/* Email */}
                      <div className="flex flex-col col-span-2">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Email
                        </label>
                        <input
                          type="email"
                          placeholder="seuemail@email.com"
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.email
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("email")}
                        />
                        {errors.email && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
      
                      {/* Telefone */}
                      <div className="flex flex-col col-span-2">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Telefone
                        </label>
                        <input
                          type="tel"
                          placeholder="(00) 00000-0000"
                          maxLength={15}
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.phone
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("phone", {
                            onChange: (e) =>
                              setValue("phone", formatPhone(e.target.value)),
                          })}
                        />
                        {errors.phone && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
      
                      {/* Senha */}
                      <div className="flex flex-col col-span-2 md:col-span-1">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Senha
                        </label>
                        <input
                          type="password"
                          placeholder="Crie uma senha"
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.password
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("password")}
                        />
                        {errors.password && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.password.message}
                          </span>
                        )}
                      </div>
      
                      {/* Confirmar Senha */}
                      <div className="flex flex-col col-span-2 md:col-span-1">
                        <label className="text-sm font-medium text-(--muted-foreground)">
                          Confirmar Senha
                        </label>
                        <input
                          type="password"
                          placeholder="Repita a senha."
                          className={`mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent outline-none border transition focus:ring-2 ${
                            errors.confirm_password
                              ? "border-(--danger) focus:ring-(--danger)"
                              : "border-(--border-subtle) focus:ring-(--primary)"
                          }`}
                          {...register("confirm_password")}
                        />
                        {errors.confirm_password && (
                          <span className="text-xs text-(--danger) mt-1">
                            {errors.confirm_password.message}
                          </span>
                        )}
                      </div>
      
                    </div>
      
                    {/* Termos */}
                    <div className="flex flex-col mt-2 lg:mt-4">
                      <label className="flex gap-2 text-[11px] lg:text-sm text-(--muted-foreground)">
                        <input type="checkbox" {...register("terms")} />
                        Li e concordo com os <a href="/terms/uso" className="text-(--primary) hover:underline">Termos</a> e <a href="/terms/privacidade" className="text-(--primary) hover:underline">Política de Privacidade</a>
                      </label>
                      {errors.terms && (
                        <span className="text-xs text-(--danger)">
                          {errors.terms.message}
                        </span>
                      )}
                    </div>
      
                    {/* Botão */}
                    <button
                      type="submit"
                      className="mt-2 lg:mt-6 w-full rounded-xl bg-(--primary) py-2.5 font-semibold text-white transition hover:opacity-90 cursor-pointer"
                    >
                      Criar Conta
                    </button>
      
                  </form>
                </div>
      
                <div className="mt-6 text-center text-sm text-muted-foreground">
                  Já tem uma conta?{" "}
                  <a href="/authentication/login" className="font-medium text-(--primary) hover:underline">
                    Fazer login
                  </a>
                </div>
      
              </div>
            </div>
          </div>
        </div>
      );
}
