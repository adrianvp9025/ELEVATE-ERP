'use client'; 

import { LoginForm } from '@/components/login-form';
import { SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
             <div className="flex items-center justify-center gap-2">
                <SlidersHorizontal className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">Elevate ERP</h1>
            </div>
            <p className="text-balance text-muted-foreground">
              Ingresa tus credenciales para acceder a tu panel
            </p>
          </div>
          <LoginForm />
           <div className="mt-4 text-center text-sm">
            ¿No tienes una cuenta?{" "}
            <Link href="/signup" className="underline">
              Regístrate
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative overflow-hidden">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url(https://placehold.co/1200x1800.png)' }}
          data-ai-hint="elevator interior"
        >
           <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="relative z-10 flex h-full items-center justify-center">
            <div className="text-white text-center space-y-4 max-w-lg p-8 bg-black/20 rounded-xl backdrop-blur-sm">
                <h2 className="text-4xl font-bold font-headline">Optimiza la Gestión de tu Transporte Vertical</h2>
                <p className="text-lg text-primary-foreground/80">Solución todo en uno para servicios de ascensores y escaleras mecánicas. Gestiona clientes, equipos e informes de campo con facilidad.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
