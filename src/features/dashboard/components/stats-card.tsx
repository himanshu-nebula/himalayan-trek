interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function StatsCard({ title, value, description, trend }: StatsCardProps) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex flex-col space-y-2">
        <span className="text-sm font-medium text-muted-foreground">
          {title}
        </span>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold">{value}</span>
          {trend && (
            <span
              className={`text-sm font-medium ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend.isPositive ? "+" : ""}{trend.value}%
            </span>
          )}
        </div>
        {description && (
          <span className="text-xs text-muted-foreground">{description}</span>
        )}
      </div>
    </div>
  );
}