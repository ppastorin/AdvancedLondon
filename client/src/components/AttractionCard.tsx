import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import InfoBadge from "./InfoBadge";
import type { Attraction } from "@shared/schema";
import { categoryNames } from "@shared/schema";

interface AttractionCardProps {
  attraction: Attraction;
  imageUrl?: string;
}

export default function AttractionCard({ attraction, imageUrl }: AttractionCardProps) {
  return (
    <Link href={`/attraction/${attraction.code}`} data-testid={`link-attraction-${attraction.code}`}>
      <Card className="h-full overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 group">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={attraction.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          )}
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur text-xs font-semibold">
              {categoryNames[attraction.category]}
            </Badge>
          </div>
          <div className="absolute top-3 left-3">
            <Badge variant="outline" className="bg-background/90 backdrop-blur font-mono text-xs">
              {attraction.code}
            </Badge>
          </div>
        </div>
        <CardContent className="p-6 space-y-4">
          <div>
            <h3 className="font-display text-xl font-semibold leading-tight mb-2 group-hover:text-primary transition-colors">
              {attraction.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {attraction.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <InfoBadge type="hours" value={attraction.openingTimes} />
            <InfoBadge type="price" value={attraction.price} />
            <InfoBadge type="time" value={attraction.visitingTime} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
