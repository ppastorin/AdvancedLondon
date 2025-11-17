import { Clock, DollarSign, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface InfoBadgeProps {
  type: "time" | "price" | "hours";
  value: string;
  variant?: "default" | "secondary" | "outline";
}

export default function InfoBadge({ type, value, variant = "secondary" }: InfoBadgeProps) {
  const getIcon = () => {
    switch (type) {
      case "time":
        return <Clock className="h-3 w-3" />;
      case "price":
        return value.toLowerCase() === "free" ? null : <DollarSign className="h-3 w-3" />;
      case "hours":
        return <Calendar className="h-3 w-3" />;
    }
  };

  const getVariant = () => {
    if (type === "price" && value.toLowerCase() === "free") {
      return "default";
    }
    return variant;
  };

  return (
    <Badge variant={getVariant()} className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium">
      {getIcon()}
      <span>{value}</span>
    </Badge>
  );
}
