'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Languages, Undo2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { translateTextAction } from '@/app/dashboard/actions';

interface TranslatedTextProps {
  originalText: string;
  originalLang: string;
  targetLang: string;
}

export function TranslatedText({ originalText, originalLang, targetLang }: TranslatedTextProps) {
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const { toast } = useToast();

  if (originalLang === targetLang) {
    return <p className="text-muted-foreground whitespace-pre-wrap p-3 bg-muted/50 rounded-md">{originalText}</p>;
  }

  const handleTranslate = async () => {
    setIsTranslating(true);
    const result = await translateTextAction({
      text: originalText,
      targetLang,
      sourceLang: originalLang,
    });
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error de Traducción',
        description: result.error,
      });
    } else if (result.data) {
      setTranslatedText(result.data.translatedText);
      setShowOriginal(false);
    }
    setIsTranslating(false);
  };

  const textToShow = showOriginal || !translatedText ? originalText : translatedText;

  return (
    <div className="p-3 bg-muted/50 rounded-md">
        <p className="text-muted-foreground whitespace-pre-wrap mb-3">{textToShow}</p>
        <div className="flex gap-2">
            {!translatedText && (
                <Button variant="ghost" size="sm" onClick={handleTranslate} disabled={isTranslating}>
                    {isTranslating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Languages className="mr-2 h-4 w-4"/>}
                    Traducir al {targetLang === 'en' ? 'Inglés' : 'Español'}
                </Button>
            )}
             {translatedText && (
                <Button variant="ghost" size="sm" onClick={() => setShowOriginal(!showOriginal)}>
                    <Undo2 className="mr-2 h-4 w-4"/>
                    {showOriginal ? 'Ver Traducción' : 'Ver Original'}
                </Button>
            )}
        </div>
    </div>
  );
}
