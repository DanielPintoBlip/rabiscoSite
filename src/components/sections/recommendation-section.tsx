'use client';

import React, { useState, useRef, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { getPersonalizedRecommendations } from '@/app/actions';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Bot, CheckCircle, Loader2, UploadCloud } from 'lucide-react';

type State = {
  recommendations: string[];
  error?: string;
};

export default function RecommendationSection() {
  const [state, setState] = useState<State>({ recommendations: [] });
  const [isPending, startTransition] = useTransition();
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setState({ recommendations: [], error: undefined });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if(preview) {
        formData.set('photoDataUri', preview);
    }

    startTransition(async () => {
      const result = await getPersonalizedRecommendations({ recommendations: [] }, formData);
      setState(result);
    });
  };

  return (
    <section id="recommendations" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-fit p-4 bg-primary/10 rounded-full mb-4">
                <Bot className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl md:text-4xl">Receba Recomendações Personalizadas com IA</CardTitle>
            <CardDescription className="text-lg mt-2 text-muted-foreground">
              Faça upload de uma foto do seu espaço e descreva o seu estilo. A nossa IA irá gerar sugestões de remodelação.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-2">
                  <Label htmlFor="photo">1. Foto do Espaço</Label>
                   <div 
                    className="w-full h-64 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-secondary cursor-pointer hover:border-primary transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                   >
                    {preview ? (
                        <Image src={preview} alt="Pré-visualização" width={300} height={240} className="max-h-full w-auto object-contain rounded-md" />
                    ) : (
                        <div className="text-center text-muted-foreground">
                            <UploadCloud className="mx-auto h-12 w-12" />
                            <p className='mt-2'>Clique para selecionar uma imagem</p>
                            <p className="text-xs">(PNG, JPG, etc.)</p>
                        </div>
                    )}
                   </div>
                  <Input 
                    id="photo" 
                    name="photo" 
                    type="file"
                    ref={fileInputRef}
                    className="hidden" 
                    onChange={handleFileChange}
                    accept="image/*"
                />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stylePreferences">2. Preferências de Estilo</Label>
                  <Textarea
                    id="stylePreferences"
                    name="stylePreferences"
                    placeholder="Ex: 'Gosto de um estilo minimalista, com cores neutras, madeira clara e muita luz natural. Quero um espaço que seja funcional para trabalhar e relaxar.'"
                    rows={8}
                    required
                    className="h-64 resize-none"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full text-lg py-6" disabled={isPending || !preview}>
                {isPending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
                {isPending ? 'A analisar...' : 'Gerar Recomendações'}
              </Button>
            </form>

            {isPending && state.recommendations.length === 0 && !state.error && (
                <div className="text-center p-8 text-muted-foreground">
                    <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                    <p className="mt-4">A nossa IA está a analisar o seu espaço... Isto pode demorar um momento.</p>
                </div>
            )}

            {state.error && (
              <Alert variant="destructive" className="mt-6">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}

            {state.recommendations.length > 0 && !isPending && (
              <div className="mt-8">
                <h3 className="font-headline text-2xl mb-4 text-center">As suas recomendações personalizadas</h3>
                <div className="p-6 bg-secondary rounded-lg border">
                  <ul className="space-y-3">
                    {state.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
