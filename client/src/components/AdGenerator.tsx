import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AdGeneratorProps {
  vehicleData: {
    brand: string;
    model: string;
    year: number;
    color: string;
    features?: string[];
  };
}

export function AdGenerator({ vehicleData }: AdGeneratorProps) {
  const [generatedAd, setGeneratedAd] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // TODO: Integrar com OpenAI API
    setTimeout(() => {
      const mockAd = `🚗 ${vehicleData.brand} ${vehicleData.model} ${vehicleData.year} - Oportunidade Imperdível!

✨ Veículo em excelente estado de conservação
🎨 Cor: ${vehicleData.color}
📅 Ano: ${vehicleData.year}

${vehicleData.features && vehicleData.features.length > 0 ? `🔧 Principais características:\n${vehicleData.features.map(f => `• ${f}`).join('\n')}\n` : ''}
💎 Totalmente revisado e pronto para você!

📞 Entre em contato e agende seu test-drive!
📍 Capoeiras Automóveis - Qualidade e Confiança

#${vehicleData.brand} #${vehicleData.model} #Seminovos #CarrosUsados`;

      setGeneratedAd(mockAd);
      setIsGenerating(false);
      
      toast({
        title: "Anúncio gerado com sucesso!",
        description: "O texto está pronto para ser copiado.",
      });
    }, 2000);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedAd);
    setCopied(true);
    toast({
      title: "Copiado!",
      description: "Texto copiado para a área de transferência.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Gerador de Anúncios</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Crie textos persuasivos para Instagram, Facebook e OLX automaticamente
        </p>
      </div>

      <div className="space-y-4">
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full"
          size="lg"
          data-testid="button-generate-ad"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          {isGenerating ? "Gerando anúncio..." : "Gerar Texto para Anúncio"}
        </Button>

        {generatedAd && (
          <div className="space-y-3">
            <Textarea
              value={generatedAd}
              readOnly
              className="min-h-[300px] font-mono text-sm"
              data-testid="textarea-generated-ad"
            />
            <Button
              onClick={handleCopy}
              variant="outline"
              className="w-full"
              data-testid="button-copy-ad"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar Texto
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
