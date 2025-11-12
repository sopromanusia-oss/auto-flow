import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { StickyNote, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Notes() {
  const [selectedVehicle, setSelectedVehicle] = useState<string>("all");
  
  const { data: vehicles = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/vehicles"],
  });

  const vehiclesWithNotes = vehicles.filter(
    (vehicle: any) => vehicle.notes && vehicle.notes.trim() !== ""
  );

  const filteredVehicles = selectedVehicle === "all" 
    ? vehiclesWithNotes 
    : vehiclesWithNotes.filter((v: any) => v.id === selectedVehicle);

  return (
    <div className="flex h-full flex-col p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Observações Gerais</h1>
        <p className="mt-2 text-muted-foreground">
          Registre lembretes sobre a loja (estoque de materiais, manutenção) e observações importantes sobre os veículos
        </p>
      </div>

      {!isLoading && vehiclesWithNotes.length > 0 && (
        <div className="mb-6">
          <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
            <SelectTrigger className="w-full md:w-[400px]">
              <SelectValue placeholder="Filtrar por veículo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Veículos ({vehiclesWithNotes.length})</SelectItem>
              {vehiclesWithNotes.map((vehicle: any) => (
                <SelectItem key={vehicle.id} value={vehicle.id}>
                  {vehicle.brand} {vehicle.model} - {vehicle.plate}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {isLoading ? (
        <p className="text-muted-foreground">Carregando...</p>
      ) : vehiclesWithNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <StickyNote className="h-16 w-16 text-muted-foreground mb-4" />
          <p className="text-lg text-muted-foreground">
            Nenhuma observação geral registrada no momento
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredVehicles.map((vehicle: any) => (
            <Link key={vehicle.id} href={`/veiculo/${vehicle.id}`}>
              <Card className="cursor-pointer transition-all hover:shadow-lg hover:border-primary">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2 text-xl">
                        {vehicle.brand} {vehicle.model}
                        <Badge variant="outline" className="ml-2">
                          {vehicle.year}
                        </Badge>
                      </CardTitle>
                      <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
                        <span>Placa: {vehicle.plate}</span>
                        <span>•</span>
                        <span>{vehicle.status}</span>
                        {vehicle.physicalLocation && vehicle.physicalLocation !== '__none__' && (
                          <>
                            <span>•</span>
                            <span>
                              📍 {vehicle.physicalLocation}
                              {vehicle.physicalLocationDetail && ` - ${vehicle.physicalLocationDetail}`}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {vehicle.image && (
                      <img
                        src={vehicle.image}
                        alt={`${vehicle.brand} ${vehicle.model}`}
                        className="h-20 w-32 rounded object-cover ml-4"
                      />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-2 rounded-lg bg-muted p-4">
                    <AlertCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-1">
                        Observações:
                      </p>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {vehicle.notes}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {!isLoading && filteredVehicles.length > 0 && (
        <div className="mt-6 text-center text-sm text-muted-foreground">
          Mostrando {filteredVehicles.length} de {vehiclesWithNotes.length} {vehiclesWithNotes.length === 1 ? 'veículo' : 'veículos'} com anotações
        </div>
      )}
    </div>
  );
}
