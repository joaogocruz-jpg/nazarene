"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const createSchema = z.object({
    first_name: z.string().min(2, "Mínimo 2 caracteres"),
    last_name: z.string().min(2, "Mínimo 2 caracteres"),
    email: z.string().email("E-mail inválido"),
    password: z.string().min(8, "Mínimo 8 caracteres"),
    confirm_password: z.string().min(8, "Mínimo 8 caracteres")
}).refine((data) => data.password === data.confirm_password, {
    message: "As senhas não coincidem",
    path: ["confirm_password"],
})

type CreateSchema = z.infer<typeof createSchema>

export default function Register() {
    const { register, handleSubmit, formState: { errors }, trigger } = useForm<CreateSchema>({
        resolver: zodResolver(createSchema) as any,
        defaultValues: { first_name: "", last_name: "", email: "", password: "", confirm_password: "" }
    })

    function onSubmit(data: CreateSchema) {
        console.log(data)
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 text-foreground">
            <div className="w-full max-w-5xl flex flex-col md:flex-row gap-10 items-stretch">
                {/* Lado com texto / branding */}
                <div className="hidden md:flex md:flex-1 md:flex-col md:justify-center md:space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                        Nazarene
                    </p>
                    <h2 className="text-3xl lg:text-4xl font-semibold text-foreground">
                        Crie sua conta e comece a organizar.
                    </h2>
                    <p className="text-sm lg:text-base text-muted-foreground max-w-md">
                        Junte-se à plataforma e tenha acesso a ferramentas de gestão
                        profissional para equipes e operações.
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
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                    Nazarene
                                </p>
                                <h1 className="text-3xl font-semibold text-foreground">
                                    Criar Conta
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Preencha os dados abaixo para se registrar.
                                </p>
                            </div>

                            {/* Formulário */}
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex flex-col space-y-2">
                                        <label
                                            htmlFor="first_name"
                                            className="text-sm font-medium text-muted-foreground"
                                        >
                                            Nome
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Seu primeiro nome"
                                            className={errors.first_name ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-red-500 focus:border-red-500" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"}
                                            style={{
                                                borderWidth: "1px",
                                                borderStyle: "solid",
                                                borderColor: "var(--border-subtle)"
                                            }}
                                            {...register("first_name")}
                                        />
                                        {errors.first_name && (
                                            <span className="text-xs text-(--danger)">{errors.first_name.message}</span>
                                        )}
                                    </div>

                                    <div className="flex flex-col space-y-2">
                                        <label
                                            htmlFor="last_name"
                                            className="text-sm font-medium text-muted-foreground"
                                        >
                                            Sobrenome
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Seu sobrenome"
                                            className={errors.last_name ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-red-500 focus:border-red-500" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"}
                                            style={{
                                                borderWidth: "1px",
                                                borderStyle: "solid",
                                                borderColor: "var(--border-subtle)"
                                            }}
                                            {...register("last_name")}
                                        />
                                        {errors.last_name && (
                                            <span className="text-xs text-(--danger)">{errors.last_name.message}</span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col space-y-2">
                                    <label
                                        htmlFor="email"
                                        className="text-sm font-medium text-muted-foreground"
                                    >
                                        E-mail
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="seu@email.com"
                                        className={errors.email ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-white text-gray-900 placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-red-500 focus:border-red-500" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-white text-gray-900 placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"}
                                        style={{
                                            borderWidth: "1px",
                                            borderStyle: "solid",
                                            borderColor: "var(--border-subtle)"
                                        }}
                                        {...register("email")}
                                    />
                                    {errors.email && (
                                        <span className="text-xs text-(--danger)">{errors.email.message}</span>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex flex-col space-y-2">
                                        <label
                                            htmlFor="password"
                                            className="text-sm font-medium text-muted-foreground"
                                        >
                                            Senha (min. 8 caracteres)
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className={errors.password ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-red-500 focus:border-red-500" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"}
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

                                    <div className="flex flex-col space-y-2">
                                        <label
                                            htmlFor="confirm_password"
                                            className="text-sm font-medium text-muted-foreground"
                                        >
                                            Confirmar Senha
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className={errors.confirm_password ? "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-red-500 focus:border-red-500" : "mt-1 rounded-xl px-3 py-2.5 w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"}
                                            style={{
                                                borderWidth: "1px",
                                                borderStyle: "solid",
                                                borderColor: "var(--border-subtle)"
                                            }}
                                            {...register("confirm_password")}
                                        />
                                        {errors.confirm_password && (
                                            <span className="text-xs text-(--danger)">{errors.confirm_password.message}</span>
                                        )}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full font-semibold rounded-xl py-2.5 px-4 text-sm tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--primary) text-white bg-(--primary) hover:bg-(--primary)/90 cursor-pointer"
                                    style={{
                                        boxShadow: "var(--glow-primary)"
                                    }}
                                >
                                    Criar Conta
                                </button>
                            </form>

                            {/* Rodapé */}
                            <div className="pt-2 text-center text-sm text-muted-foreground">
                                <span>Já tem uma conta? </span>
                                <a
                                    href="/authentication/login"
                                    className="font-medium text-(--accent-foreground) hover:underline"
                                >
                                    Fazer login
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
