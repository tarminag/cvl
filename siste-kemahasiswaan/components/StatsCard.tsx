interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: string;
  color?: string;
}

export default function StatsCard({
  title,
  value,
  icon,
  color = "blue",
}: StatsCardProps) {
  const colorClasses = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    purple: "bg-purple-500",
    red: "bg-red-500",
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        {icon && (
          <div
            className={`w-12 h-12 ${
              colorClasses[color as keyof typeof colorClasses]
            } rounded-lg flex items-center justify-center text-white text-xl`}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
