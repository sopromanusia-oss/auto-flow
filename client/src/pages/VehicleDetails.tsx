import { useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VehicleDetailsHeader } from "@/components/VehicleDetailsHeader";
import { VehicleTimeline } from "@/components/VehicleTimeline";
import { VehicleCosts } from "@/components/VehicleCosts";
import { AdGenerator } from "@/components/AdGenerator";
import { EditVehicleDialog } from "@/components/EditVehicleDialog";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function VehicleDetails() {
  const params = useParams();
  const vehicleId = params.id || "";
  const [activeTab, setActiveTab] = useState("visao-geral");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const { data: vehicle, isLoading } = useQuery<any>({
    queryKey: [`/api/vehicles/${vehicleId}`],
    enabled: !!vehicleId,
  });

  if (isLoading) {
    return (
      <div className="flex h-full flex-col p-8">
        <Skeleton className="h-32 w-full mb-4" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground">Veículo não encontrado</h2>
          <p className="mt-2 text-muted-foreground">O veículo que você procura não existe.</p>
        </Card>
      </div>
    );
  }

  const mockTimeline = [
    {
      id: "1",
      status: "Mecânica",
      date: "11/01/2025 14:30",
      user: "João Silva",
      notes: "Veículo movido para manutenção preventiva",
    },
    {
      id: "2",
      status: "Lavagem",
      date: "09/01/2025 10:15",
      user: "Maria Santos",
    },
    {
      id: "3",
      status: "Entrada",
      date: "08/01/2025 09:00",
      user: "Carlos Oliveira",
      notes: "Veículo recebido com documentação completa",
    },
  ];

  const mockCosts = [
    {
      id: "1",
      category: "Mecânica",
      description: "Troca de óleo e filtros",
      value: 450.0,
      date: "10/01/2025",
    },
    {
      id: "2",
      category: "Estética",
      description: "Polimento e cristalização",
      value: 800.0,
      date: "09/01/2025",
    },
    {
      id: "3",
      category: "Mecânica",
      description: "Substituição de pastilhas de freio",
      value: 620.0,
      date: "09/01/2025",
    },
    {
      id: "4",
      category: "Documentação",
      description: "Transferência de propriedade",
      value: 350.0,
      date: "08/01/2025",
    },
  ];

  return (
    <div className="flex h-full flex-col">
      <VehicleDetailsHeader
        image={vehicle.images?.[0]?.imageUrl || "/api/placeholder/400/300"}
        brand={vehicle.brand}
        model={vehicle.model}
        year={vehicle.year}
        plate={vehicle.plate}
        color={vehicle.color}
        location={vehicle.location}
        onBack={() => window.history.back()}
        onEdit={() => setIsEditDialogOpen(true)}
      />

      <EditVehicleDialog
        vehicleId={vehicleId}
        vehicle={vehicle}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />

      <div className="flex-1 overflow-y-auto p-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6" data-testid="tabs-vehicle-details">
            <TabsTrigger value="visao-geral" data-testid="tab-visao-geral">
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="historico" data-testid="tab-historico">
              Histórico
            </TabsTrigger>
            <TabsTrigger value="custos" data-testid="tab-custos">
              Custos
            </TabsTrigger>
            <TabsTrigger value="anotacoes" data-testid="tab-anotacoes">
              Anotações Rápidas
            </TabsTrigger>
            <TabsTrigger value="anuncio" data-testid="tab-anuncio">
              Anúncio
            </TabsTrigger>
            <TabsTrigger value="midia" data-testid="tab-midia">
              Mídia
            </TabsTrigger>
            <TabsTrigger value="documentos" data-testid="tab-documentos">
              Documentos
            </TabsTrigger>
            <TabsTrigger value="checklist" data-testid="tab-checklist">
              Checklist
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visao-geral">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Informações do Veículo
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Marca</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.brand}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Modelo</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.model}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Ano</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.year}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Cor</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.color}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Placa</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.plate}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Localização Atual
                  </p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.location}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Combustível</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.fuelType || "Não informado"}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Quilometragem</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {vehicle.kmOdometer ? `${vehicle.kmOdometer} km` : "Não informada"}
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="historico">
            <VehicleTimeline events={mockTimeline} />
          </TabsContent>

          <TabsContent value="custos">
            <VehicleCosts
              costs={mockCosts}
              onAddCost={() => console.log("Adicionar custo")}
            />
          </TabsContent>

          <TabsContent value="anotacoes">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Anotações Rápidas
              </h3>
              <p className="text-muted-foreground">
                Funcionalidade de anotações será implementada em breve.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="anuncio">
            <AdGenerator
              vehicleId={vehicleId}
              vehicleData={{
                brand: vehicle.brand,
                model: vehicle.model,
                year: vehicle.year,
                color: vehicle.color,
                features: vehicle.features || [],
              }}
            />
          </TabsContent>

          <TabsContent value="midia">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Galeria de Fotos
              </h3>
              <p className="text-muted-foreground">
                Funcionalidade de galeria será implementada em breve.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="documentos">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Documentos
              </h3>
              <p className="text-muted-foreground">
                Funcionalidade de documentos será implementada em breve.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="checklist">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                Checklist de Qualidade
              </h3>
              <p className="text-muted-foreground">
                Funcionalidade de checklist será implementada em breve.
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
