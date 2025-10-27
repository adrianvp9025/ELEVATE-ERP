'use client';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download } from 'lucide-react';
import Image from 'next/image';

interface PdfViewerProps {
    documentUrl: string;
}

export function PdfViewer({ documentUrl }: PdfViewerProps) {
    return (
        <Card>
            <CardContent className="p-2">
                <div className="bg-muted/50 rounded-lg p-4 flex flex-col items-center gap-4">
                    <div className="w-full flex justify-center items-center bg-background p-4 border rounded-md shadow-inner overflow-hidden">
                        <Image 
                            src="https://placehold.co/800x1131.png"
                            alt="Document preview"
                            width={800}
                            height={1131}
                            className="object-contain max-w-full h-auto"
                            data-ai-hint="document page"
                        />
                    </div>
                    <div className="flex items-center justify-center gap-4 rounded-full bg-background border px-4 py-1 shadow-sm">
                        <Button variant="ghost" size="icon"><ChevronLeft /></Button>
                        <span>Página 1 de 1</span>
                        <Button variant="ghost" size="icon"><ChevronRight /></Button>
                        <Separator orientation="vertical" className="h-6" />
                        <Button variant="ghost" size="icon"><ZoomOut /></Button>
                        <Button variant="ghost" size="icon"><ZoomIn /></Button>
                        <Separator orientation="vertical" className="h-6" />
                        <Button variant="ghost" size="icon"><Download /></Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

// Separator is a local component because it's only used here
function Separator({ orientation = 'horizontal', className }: { orientation?: 'horizontal' | 'vertical', className?: string }) {
  return (
    <div
      className={`shrink-0 bg-border ${
        orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]'
      } ${className}`}
    />
  );
}
