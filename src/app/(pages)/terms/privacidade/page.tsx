export default function PrivacidadePage() {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
  
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Política de Privacidade
            </h1>
            <p className="text-gray-600 mt-2">
              Igreja do Nazareno em Samambaia
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Última atualização: 18/02/2026
            </p>
          </div>
  
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 space-y-10">
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                1. Dados Coletados
              </h2>
              <ul className="list-disc ml-6 text-gray-600 space-y-1">
                <li>Nome</li>
                <li>E-mail</li>
                <li>Telefone (se fornecido)</li>
                <li>Pedidos de oração enviados</li>
                <li>Dados técnicos como IP e navegador</li>
              </ul>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                2. Finalidade do Uso
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Os dados são utilizados exclusivamente para comunicação,
                organização interna e atendimento aos pedidos enviados.
                Não vendemos ou comercializamos dados pessoais.
              </p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                3. Pedidos Anônimos
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Quando o pedido for enviado de forma anônima,
                nenhuma identificação será exibida publicamente.
              </p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                4. Segurança
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Adotamos medidas técnicas e organizacionais para proteger
                os dados contra acessos não autorizados,
                vazamentos e alterações indevidas.
              </p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                5. Direitos do Titular
              </h2>
              <p className="text-gray-600 leading-relaxed">
                O usuário pode solicitar acesso, correção ou exclusão
                de seus dados entrando em contato com a igreja.
              </p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                6. Alterações
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Esta Política pode ser atualizada a qualquer momento
                para adequação legal ou melhoria da plataforma.
              </p>
            </section>
  
          </div>
  
          <footer className="text-center text-sm text-gray-400 mt-12">
            © 2026 Igreja do Nazareno em Samambaia
          </footer>
  
        </div>
      </main>
    )
  }