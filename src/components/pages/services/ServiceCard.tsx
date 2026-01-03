interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  price?: string;
  popular?: boolean;
}

export default function ServiceCard({
  title,
  description,
  features,
  price,
  popular = false
}: ServiceCardProps) {
  return (
    <div className={`
      relative rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl dark:hover:shadow-gray-800/50
      ${popular
        ? 'border-2 border-accent-500 dark:border-accent-400 transform scale-[1.02] bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800'
        : 'border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'
      }
    `}>
      {/* Badge Popular */}
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent-500 hover:bg-accent-600 dark:bg-accent-600 dark:hover:bg-accent-700 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md transition-colors">
          Mais Popular
        </div>
      )}

      {/* Título */}
      <h3 className={`
        text-2xl font-bold mb-2
        ${popular
          ? 'text-primary-600 dark:text-primary-400'
          : 'text-gray-800 dark:text-gray-200'
        }
      `}>
        {title}
      </h3>

      {/* Descrição */}
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {description}
      </p>

      {/* Lista de Features */}
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start group">
            {/* Ícone de check com animação */}
            <div className="mr-3 mt-1 flex-shrink-0">
              <div className="
                w-5 h-5 rounded-full
                bg-accent-100 dark:bg-accent-900/30
                flex items-center justify-center
                group-hover:scale-110 transition-transform
              ">
                <span className="text-accent-600 dark:text-accent-400 font-bold text-sm">✓</span>
              </div>
            </div>

            {/* Texto do feature */}
            <span className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* Preço (se houver) */}
      {price && (
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {price}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              *Valores personalizados conforme projeto
            </div>
            <button className="
              w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300
              bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700
              dark:from-primary-600 dark:to-primary-700 dark:hover:from-primary-700 dark:hover:to-primary-800
              text-white shadow-md hover:shadow-lg
            ">
              Solicitar Orçamento
            </button>
          </div>
        </div>
      )}
    </div>
  );
}