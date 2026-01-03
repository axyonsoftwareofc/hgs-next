// src/components/pages/services/ServiceCard.tsx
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
    <div className={`bg-white rounded-xl shadow-lg p-8 ${popular ? 'border-2 border-green-500' : ''}`}>
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="text-gray-700">✓ {feature}</li>
        ))}
      </ul>
      {price && <p className="text-2xl font-bold text-blue-600">{price}</p>}
    </div>
  );
}