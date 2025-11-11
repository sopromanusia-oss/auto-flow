import { useState } from "react";
import { KanbanColumn } from "./KanbanColumn";
import { VehicleCard, VehicleCardProps } from "./VehicleCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface KanbanBoardProps {
  vehicles: VehicleCardProps[];
}

export function KanbanBoard({ vehicles }: KanbanBoardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState<string>("all");

  const locations = [
    "Entrada",
    "Lavagem",
    "Mecânica",
    "Funilaria",
    "Documentação",
    "Pronto para Venda",
  ];

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.plate?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLocation =
      locationFilter === "all" || vehicle.location === locationFilter;

    return matchesSearch && matchesLocation;
  });

  const getVehiclesByLocation = (location: string) =>
    filteredVehicles.filter((v) => v.location === location);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar veículo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search-vehicle"
          />
        </div>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-full sm:w-64" data-testid="select-location-filter">
            <SelectValue placeholder="Filtrar por localização" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Localizações</SelectItem>
            {locations.map((location) => (
              <SelectItem key={location} value={location}>
                {location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex h-full gap-4 pb-4">
          {locations.map((location) => {
            const vehiclesInLocation = getVehiclesByLocation(location);
            return (
              <KanbanColumn
                key={location}
                title={location}
                count={vehiclesInLocation.length}
              >
                {vehiclesInLocation.map((vehicle) => (
                  <VehicleCard key={vehicle.id} {...vehicle} />
                ))}
              </KanbanColumn>
            );
          })}
        </div>
      </div>
    </div>
  );
}
