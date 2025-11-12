import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin } from "lucide-react";

interface ChangeLocationDialogProps {
  vehicleId: string;
  currentLocation: string;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ChangeLocationDialog({ 
  vehicleId, 
  currentLocation,
  trigger,
  open: controlledOpen,
  onOpenChange 
}: ChangeLocationDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    location: currentLocation,
    locationDetail: "",
    notes: "",
  });

  useEffect(() => {
    if (open && currentLocation) {
      const parts = currentLocation.split(" - ");
      const baseLocation = parts[0];
      const detail = parts.length > 1 ? parts.slice(1).join(" - ") : "";
      
      const locationExists = locations.some(loc => loc.value === baseLocation);
      
      setFormData({
        location: locationExists ? baseLocation : currentLocation,
        locationDetail: locationExists && detail ? detail : "",
        notes: "",
      });
    }
  }, [open, currentLocation]);

  const locations = [
    { value: "Entrada", needsDetail: false },
    { value: "Higienização/Funilaria", needsDetail: false },
    { value: "Mecânica", needsDetail: false },
    { value: "Oficina", needsDetail: true, placeholder: "Ex: Paulo, Pensin, Adailton..." },
    { value: "Documentação", needsDetail: false },
    { value: "Pátio da Loja", needsDetail: false },
    { value: "Casa", needsDetail: false },
    { value: "Outra Loja", needsDetail: true, placeholder: "Ex: Loja do João..." },
    { value: "Pronto para Venda", needsDetail: false },
    { value: "Vendido", needsDetail: false },
  ];

  const selectedLocation = locations.find(loc => loc.value === formData.location);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const finalLocation = selectedLocation?.needsDetail && formData.locationDetail.trim()
        ? `${formData.location} - ${formData.locationDetail.trim()}`
        : formData.location;

      if (selectedLocation?.needsDetail && !formData.locationDetail.trim()) {
        toast({
          title: "Detalhe obrigatório",
          description: `Por favor, especifique ${formData.location === "Oficina" ? "qual oficina" : "qual loja"}.`,
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      const response = await fetch(`/api/vehicles/${vehicleId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: finalLocation,
          moveNotes: formData.notes || null,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao atualizar localização");
      }

      toast({
        title: "Localização atualizada!",
        description: `O veículo foi movido para: ${finalLocation}`,
      });

      queryClient.invalidateQueries({ queryKey: [`/api/vehicles/${vehicleId}`] });
      queryClient.invalidateQueries({ queryKey: [`/api/vehicles/${vehicleId}/history`] });
      queryClient.invalidateQueries({ queryKey: ["/api/vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["/api/metrics"] });

      setFormData({
        location: currentLocation,
        locationDetail: "",
        notes: "",
      });

      setOpen(false);
    } catch (error) {
      console.error("Erro ao atualizar localização:", error);
      toast({
        title: "Erro ao atualizar localização",
        description: "Ocorreu um erro. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const defaultTrigger = (
    <Button variant="outline" size="sm">
      <MapPin className="mr-2 h-4 w-4" />
      Mudar Localização
    </Button>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Mudar Localização do Veículo</DialogTitle>
          <DialogDescription>
            Movimente o veículo para outra localização e registre o histórico
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="location">Nova Localização</Label>
            <Select
              value={formData.location}
              onValueChange={(value) => setFormData({ ...formData, location: value, locationDetail: "" })}
            >
              <SelectTrigger id="location">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc.value} value={loc.value}>
                    {loc.value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedLocation?.needsDetail && (
            <div className="space-y-2">
              <Label htmlFor="locationDetail">
                {formData.location === "Oficina" ? "Qual Oficina?" : "Qual Loja?"}
              </Label>
              <Input
                id="locationDetail"
                placeholder={selectedLocation.placeholder}
                value={formData.locationDetail}
                onChange={(e) => setFormData({ ...formData, locationDetail: e.target.value })}
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="notes">Observações (opcional)</Label>
            <Textarea
              id="notes"
              placeholder="Ex: Veículo enviado para conserto do motor"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Movendo..." : "Mover Veículo"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
