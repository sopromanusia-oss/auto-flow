import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckSquare, CheckCircle2, Circle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

const checklistItems = {
  mecanica: [
    "Motor e transmissão",
    "Sistema de freios",
    "Suspensão e direção",
    "Sistema elétrico",
    "Fluidos e filtros",
    "Pneus e rodas"
  ],
  estetica: [
    "Pintura e funilaria",
    "Interior e estofados",
    "Vidros e espelhos",
    "Faróis e lanternas",
    "Limpeza completa",
    "Polimento"
  ],
  documentacao: [
    "CRLV atualizado",
    "Transferência liberada",
    "Multas quitadas",
    "IPVA em dia",
    "Laudo cautelar",
    "Vistoria"
  ],
  preparacao: [
    "Fotos profissionais",
    "Anúncio criado",
    "Preço definido",
    "Checklist completo",
    "Documentação OK",
    "Pronto para exposição"
  ]
};

const checklistTitles = {
  mecanica: "Inspeção Mecânica",
  estetica: "Inspeção Estética",
  documentacao: "Documentação",
  preparacao: "Preparação para Venda"
};

export default function Checklists() {
  const [selectedVehicle, setSelectedVehicle] = useState<string>("all");

  const { data: vehicles = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/vehicles"],
  });

  const activeVehicles = vehicles.filter(
    v => v.status !== "Vendido" && v.status !== "Arquivado"
  );

  const filteredVehicles =
    selectedVehicle === "all"
      ? activeVehicles
      : activeVehicles.filter(v => v.id === selectedVehicle);

  const getCompletionPercentage = (vehicle: any) => {
    const checklist = vehicle.checklist || {};
    const totalItems = Object.values(checklistItems).flat().length;
    const completedItems = Object.values(checklist)
      .flat()
      .filter((item): item is string => typeof item === "string").length;
    return Math.round((completedItems / totalItems) * 100);
  };

  const getChecklistStatus = (vehicle: any, category: keyof typeof checklistItems) => {
    const checklist = vehicle.checklist || {};
    const categoryItems = checklistItems[category];
    const completed = (checklist[category] || []).length;
    return {
      completed,
      total: categoryItems.length,
      percentage: Math.round((completed / categoryItems.length) * 100)
    };
  };

  if (isLoading) {
    return (
      <div className="flex h-full flex-col p-8">
        <Skeleton className="h-12 w-64 mb-8" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col p-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Checklists</h1>
          <p className="mt-2 text-muted-foreground">
            Acompanhe o progresso dos checklists de todos os veículos
          </p>
        </div>
        <div className="w-64">
          <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
            <SelectTrigger>
              <SelectValue placeholder="Filtrar por veículo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Veículos</SelectItem>
              {activeVehicles.map((vehicle) => (
                <SelectItem key={vehicle.id} value={vehicle.id}>
                  {vehicle.brand} {vehicle.model} - {vehicle.plate}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredVehicles.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Nenhum veículo encontrado
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {filteredVehicles.map((vehicle) => (
            <Card key={vehicle.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <Link href={`/veiculo/${vehicle.id}`}>
                      <CardTitle className="hover:text-primary cursor-pointer">
                        {vehicle.brand} {vehicle.model} - {vehicle.year}
                      </CardTitle>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">
                      {vehicle.plate} • {vehicle.status}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {getCompletionPercentage(vehicle)}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Completo
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {(Object.keys(checklistItems) as Array<keyof typeof checklistItems>).map((category) => {
                    const status = getChecklistStatus(vehicle, category);
                    const items = checklistItems[category];
                    const completedItems = vehicle.checklist?.[category] || [];

                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-sm font-semibold flex items-center gap-2">
                            <CheckSquare className="h-4 w-4 text-primary" />
                            {checklistTitles[category]}
                          </h3>
                          <span className="text-xs text-muted-foreground">
                            {status.completed}/{status.total}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {items.map((item, idx) => {
                            const isCompleted = completedItems.includes(item);
                            return (
                              <div
                                key={idx}
                                className={`flex items-center gap-2 text-xs p-1.5 rounded ${
                                  isCompleted
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 flex-shrink-0" />
                                )}
                                <span className="truncate">{item}</span>
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${status.percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
