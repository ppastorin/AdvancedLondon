import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Map, Search, ArrowLeft, MapPin } from "lucide-react";
import type { Attraction } from "@shared/schema";
import { categoryNames } from "@shared/schema";

export default function MapView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAttraction, setSelectedAttraction] = useState<string | null>(null);

  const { data: attractions, isLoading } = useQuery<Attraction[]>({
    queryKey: ["/api/attractions"],
  });

  const filteredAttractions = attractions?.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="font-display text-2xl font-semibold">Map View</h1>
                <p className="text-sm text-muted-foreground">
                  {attractions?.length || 0} locations across London
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-full md:w-96 border-r bg-muted/30 flex flex-col">
          <div className="p-4 border-b bg-background">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-map-search"
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {isLoading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 rounded-lg" />
                ))
              ) : filteredAttractions && filteredAttractions.length > 0 ? (
                filteredAttractions.map((attraction) => (
                  <Card
                    key={attraction.id}
                    className={`cursor-pointer hover-elevate active-elevate-2 transition-all ${
                      selectedAttraction === attraction.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedAttraction(attraction.id)}
                    data-testid={`card-map-attraction-${attraction.code}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono text-xs shrink-0">
                            {attraction.code}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {categoryNames[attraction.category]}
                          </Badge>
                        </div>
                        <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                        {attraction.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {attraction.description}
                      </p>
                      <Link href={`/attraction/${attraction.code}`} onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="sm" className="mt-3 w-full text-xs" data-testid={`button-view-${attraction.code}`}>
                          View Details
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  No locations found
                </div>
              )}
            </div>
          </ScrollArea>
        </aside>

        {/* Map Area */}
        <div className="flex-1 relative bg-muted">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 max-w-md px-4">
              <Map className="h-24 w-24 text-muted-foreground mx-auto" />
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-semibold">Interactive Map</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The interactive map will display all {attractions?.length || 0} locations with custom markers.
                  Click on any location in the sidebar to see it highlighted on the map.
                </p>
              </div>
              {selectedAttraction && (
                <div className="p-4 bg-background border rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Selected: {attractions?.find(a => a.id === selectedAttraction)?.title}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
