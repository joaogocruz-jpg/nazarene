export default function TermosPage() {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
  
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Termos de Uso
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
                1. Sobre a Plataforma
              </h2>
              <p className="text-gray-600 leading-relaxed">
                O site tem como finalidade divulgar notícias, eventos,
                receber pedidos de oração (anônimos ou identificados)
                e auxiliar na gestão administrativa interna da igreja.
              </p>
              <ul className="list-disc ml-6 text-gray-600 space-y-1">
                <li>Divulgação de eventos e comunicados</li>
                <li>Pedidos de oração</li>
                <li>Conteúdo informativo e espiritual</li>
                <li>Gestão administrativa interna</li>
              </ul>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                2. Uso do Site
              </h2>
              <p className="text-gray-600 leading-relaxed">
                O usuário compromete-se a utilizar o site de forma ética e legal,
                fornecendo informações verdadeiras quando optar por se identificar.
              </p>
              <ul className="list-disc ml-6 text-gray-600 space-y-1">
                <li>Não utilizar para fins ilícitos</li>
                <li>Não enviar conteúdos ofensivos ou ilegais</li>
                <li>Respeitar a finalidade institucional da plataforma</li>
              </ul>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                3. Área Administrativa
              </h2>
              <p className="text-gray-600 leading-relaxed">
                O acesso é restrito a usuários autorizados.
                Os administradores são responsáveis por manter
                suas credenciais seguras e utilizar o sistema
                exclusivamente para fins institucionais.
              </p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                4. Pedidos de Oração
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Os pedidos podem ser enviados de forma anônima ou identificada.
                As informações serão utilizadas exclusivamente para fins pastorais.
              </p>
            </section>
  
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800">
                5. Atualizações
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Estes Termos podem ser atualizados a qualquer momento,
                sendo recomendada a revisão periódica desta página.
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