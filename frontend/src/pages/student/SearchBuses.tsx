import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useBusSearch } from "@/hooks/useBuses";
import { SearchForm } from "@/components/forms/SearchForm";
import { BusCard } from "@/components/cards/BusCard";
import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import type { BusSearchResult } from "@/types";

export function SearchBuses() {
  const [searchParams] = useSearchParams();
  const initialFrom = searchParams.get("from") || "";
  const initialTo = searchParams.get("to") || "";
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [searched, setSearched] = useState(!!initialFrom && !!initialTo);

  const { data: results, isLoading } = useBusSearch(from, to);

  const handleSearch = (searchFrom: string, searchTo: string) => {
    setFrom(searchFrom);
    setTo(searchTo);
    setSearched(true);
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-2">Search Buses</h1>
        <p className="text-muted-foreground mb-6">
          Find the best bus for your commute
        </p>

        <Card className="mb-8">
          <CardContent className="p-6">
            <SearchForm onSearch={handleSearch} isLoading={isLoading} />
          </CardContent>
        </Card>

        {searched && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              {isLoading
                ? "Searching..."
                : results
                ? `${results.length} buses found`
                : "Search for buses"}
            </h2>

            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                      <div className="h-3 bg-muted rounded w-1/2 mb-2" />
                      <div className="h-3 bg-muted rounded w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {results && results.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.map((result: BusSearchResult) => (
                  <BusCard key={result.bus.id} bus={result.bus} />
                ))}
              </div>
            )}

            {results && results.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium">No buses found</p>
                  <p className="text-muted-foreground">
                    Try different source/destination locations
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}