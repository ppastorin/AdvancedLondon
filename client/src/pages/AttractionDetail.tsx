import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import InfoBadge from "@/components/InfoBadge";
import { ArrowLeft, MapPin, ExternalLink } from "lucide-react";
import type { Attraction, Category } from "@shared/schema";
import { categoryNames } from "@shared/schema";
import areasImage from "@assets/generated_images/Victorian_mews_street_London_4301363f.png";
import buildingsImage from "@assets/generated_images/Brutalist_London_building_e88be1e0.png";
import museumsImage from "@assets/generated_images/London_museum_interior_a9f1fa08.png";
import odditiesImage from "@assets/generated_images/Quirky_London_oddity_a6940348.png";
import parksImage from "@assets/generated_images/Beautiful_London_park_cafaf4dd.png";
import religiousImage from "@assets/generated_images/London_historic_church_312bbd46.png";
import shoppingImage from "@assets/generated_images/London_street_market_37446f42.png";
import viewsImage from "@assets/generated_images/London_skyline_panorama_f382f4dc.png";

const categoryImages: Record<Category, string> = {
  A: areasImage,
  B: buildingsImage,
  M: museumsImage,
  O: odditiesImage,
  P: parksImage,
  R: religiousImage,
  S: shoppingImage,
  V: viewsImage,
};

export default function AttractionDetail() {
  const [, params] = useRoute("/attraction/:code");
  const code = params?.code;

  const { data: attraction, isLoading } = useQuery<Attraction>({
    queryKey: [`/api/attractions/${code}`],
    enabled: !!code,
  });

  const { data: allAttractions } = useQuery<Attraction[]>({
    queryKey: ["/api/attractions"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Skeleton className="w-full h-[50vh]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-32" />
              <Skeleton className="h-64" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-96" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!attraction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold">Attraction not found</h2>
          <Link href="/">
            <Button variant="outline">Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const nearbyAttractionsList = allAttractions?.filter(a => 
    attraction.nearbyAttractions.includes(a.code)
  ) || [];

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attraction.googleMapsCode)}`;

  return (
    <div className="min-h-screen">
      {/* Hero Image */}
      <section className="relative h-[50vh] min-h-[400px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${categoryImages[attraction.category]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>
        
        <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
          <div>
            <Link href={`/category/${attraction.category}`}>
              <Button variant="secondary" size="sm" className="gap-2 bg-background/90 backdrop-blur" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
                Back to {categoryNames[attraction.category]}
              </Button>
            </Link>
          </div>
          
          <div className="max-w-4xl">
            <Badge variant="secondary" className="mb-3 bg-background/90 backdrop-blur">
              {attraction.code}
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3">
              {attraction.title}
            </h1>
            <Badge className="bg-primary/90 backdrop-blur">
              {categoryNames[attraction.category]}
            </Badge>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Info */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-3">
                    <InfoBadge type="hours" value={attraction.openingTimes} />
                    <InfoBadge type="price" value={attraction.price} />
                    <InfoBadge type="time" value={attraction.visitingTime} />
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-2xl">About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg leading-relaxed text-foreground/90">
                    {attraction.description}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-xl">Location</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-square rounded-md bg-muted border flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                      <p className="text-xs text-muted-foreground font-mono">
                        {attraction.googleMapsCode}
                      </p>
                    </div>
                  </div>
                  <a 
                    href={googleMapsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full gap-2" variant="outline" data-testid="button-directions">
                      <ExternalLink className="h-4 w-4" />
                      Get Directions
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Nearby Attractions */}
              {nearbyAttractionsList.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display text-xl">Nearby Attractions</CardTitle>
                    <p className="text-sm text-muted-foreground">Within 15 minutes</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {nearbyAttractionsList.map((nearby) => (
                      <Link key={nearby.id} href={`/attraction/${nearby.code}`}>
                        <div className="flex items-start gap-3 p-3 rounded-md hover-elevate active-elevate-2 cursor-pointer border">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="font-mono text-xs shrink-0">
                                {nearby.code}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {categoryNames[nearby.category]}
                              </span>
                            </div>
                            <h4 className="font-semibold text-sm line-clamp-2">
                              {nearby.title}
                            </h4>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
