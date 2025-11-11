import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VehicleDetailsHeader } from "@/components/VehicleDetailsHeader";
import { VehicleTimeline } from "@/components/VehicleTimeline";
import { VehicleCosts } from "@/components/VehicleCosts";
import { AdGenerator } from "@/components/AdGenerator";
import { Card } from "@/components/ui/card";
import bmwImg from "@assets/stock_images/bmw_320i_black_luxur_4b30c2e9.jpg";

export default function VehicleDetails() {
  const [activeTab, setActiveTab] = useState("visao-geral");

  //TODO: remove mock functionality - replace with real data from backend
  const mockVehicle = {
    image: bmwImg,
    brand: "BMW",
    model: "320i",
    year: 2021,
    plate: "DEF-9012",
    color: "Preto",
    location: "Mecânica",
  };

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
        {...mockVehicle}
        onBack={() => console.log("Voltar clicado")}
        onEdit={() => console.log("Editar clicado")}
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
                    {mockVehicle.brand}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Modelo</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {mockVehicle.model}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Ano</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {mockVehicle.year}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Cor</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {mockVehicle.color}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Placa</p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {mockVehicle.plate}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Localização Atual
                  </p>
                  <p className="mt-1 text-base font-semibold text-card-foreground">
                    {mockVehicle.location}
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
              vehicleData={{
                brand: mockVehicle.brand,
                model: mockVehicle.model,
                year: mockVehicle.year,
                color: mockVehicle.color,
                features: [
                  "Ar condicionado digital",
                  "Direção elétrica",
                  "Bancos de couro",
                  "Rodas de liga leve",
                  "Sensor de estacionamento",
                  "Multimídia com tela touch",
                ],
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
