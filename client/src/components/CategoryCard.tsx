import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { MapPin, Building2, GraduationCap, Sparkles, Trees, Church, ShoppingBag, Eye } from "lucide-react";
import type { Category } from "@shared/schema";
import { categoryNames, categoryDescriptions } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
  count?: number;
}

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
  A: MapPin,
  B: Building2,
  M: GraduationCap,
  O: Sparkles,
  P: Trees,
  R: Church,
  S: ShoppingBag,
  V: Eye,
};

const categoryColors: Record<Category, string> = {
  A: "text-blue-600",
  B: "text-amber-600",
  M: "text-purple-600",
  O: "text-pink-600",
  P: "text-green-600",
  R: "text-indigo-600",
  S: "text-orange-600",
  V: "text-cyan-600",
};

export default function CategoryCard({ category, count }: CategoryCardProps) {
  const Icon = categoryIcons[category];

  return (
    <Link href={`/category/${category}`} data-testid={`link-category-${category}`}>
      <Card className="h-full p-6 hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 group">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`p-4 rounded-full bg-muted group-hover:scale-110 transition-transform duration-200`}>
            <Icon className={`h-8 w-8 ${categoryColors[category]}`} />
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-semibold">
              {categoryNames[category]}
            </h3>
            {count !== undefined && (
              <p className="text-sm text-muted-foreground font-medium">
                {count} {count === 1 ? 'location' : 'locations'}
              </p>
            )}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {categoryDescriptions[category]}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
