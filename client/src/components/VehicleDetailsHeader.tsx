import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit } from "lucide-react";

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
}: VehicleDetailsHeaderProps) {
  const locationColors: Record<string, string> = {
    "Entrada": "bg-blue-600",
    "Lavagem": "bg-cyan-600",
    "Mecânica": "bg-amber-600",
    "Funilaria": "bg-orange-600",
    "Documentação": "bg-purple-600",
    "Pronto para Venda": "bg-green-600",
  };

  return (
    <div className="border-b border-border bg-card">
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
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

        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <img
              src={image}
              alt={`${brand} ${model}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <div className="mb-4">
              <Badge className={`${locationColors[location] || "bg-gray-600"} text-white border-0 mb-3`}>
                {location}
              </Badge>
              <h1 className="text-3xl font-bold text-card-foreground">
                {brand} {model}
              </h1>
              <p className="mt-1 text-lg text-muted-foreground">{year}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Placa</p>
                <p className="mt-1 text-base font-semibold text-card-foreground">{plate}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cor</p>
                <p className="mt-1 text-base font-semibold text-card-foreground">{color}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
