import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, MapPin } from "lucide-react";

interface VehicleDetailsHeaderProps {
  image: string;
  brand: string;
  model: string;
  year: number;
  plate: string;
  color: string;
  location: string;
  onBack?: () => void;
  onEdit?: () => void;
  onChangeLocation?: () => void;
}

export function VehicleDetailsHeader({
  image,
  brand,
  model,
  year,
  plate,
  color,
  location,
  onBack,
  onEdit,
  onChangeLocation,
}: VehicleDetailsHeaderProps) {
  const locationColors: Record<string, string> = {
    "Entrada": "bg-blue-600",
    "Higienização/Funilaria": "bg-cyan-600",
    "Mecânica": "bg-amber-600",
    "Documentação": "bg-purple-600",
    "Pronto para Venda": "bg-green-600",
  };

  return (
    <div className="border-b border-border bg-card">
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <div className="flex gap-2">
            {onChangeLocation && (
              <Button
                variant="outline"
                size="sm"
                onClick={onChangeLocation}
                data-testid="button-change-location"
              >
                <MapPin className="mr-2 h-4 w-4" />
                Mudar Localização
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={onEdit}
              data-testid="button-edit"
            >
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-32 h-24 overflow-hidden rounded-lg flex-shrink-0">
            <img
              src={image}
              alt={`${brand} ${model}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-card-foreground">
                {brand} {model}
              </h1>
              <Badge className={`${locationColors[location] || "bg-gray-600"} text-white border-0`}>
                {location}
              </Badge>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Ano:</span>
                <span className="font-semibold text-card-foreground">{year}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Placa:</span>
                <span className="font-semibold text-card-foreground">{plate}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Cor:</span>
                <span className="font-semibold text-card-foreground">{color}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
