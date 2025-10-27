'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { signUpAction } from '@/app/actions/auth';
import { useState } from 'react';

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const result = await signUpAction(formData);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error en el Registro',
        description: result.error,
      });
    } else {
      toast({
        title: '¡Registro Exitoso!',
        description: 'Tu cuenta ha sido creada. Ahora un administrador debe aprobarla.',
      });
      router.push('/');
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSignup} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="admin-name">Tu Nombre Completo</Label>
        <Input
          id="admin-name"
          name="adminName"
          type="text"
          placeholder="Ej: Ana García"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Correo electrónico</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="tu@correo.com"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input id="password" name="password" type="password" required />
      </div>
      <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading}>
        {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
      </Button>
      <div className="mt-4 text-center text-sm">
        ¿Ya tienes una cuenta?{' '}
        <Link href="/" className="underline">
          Inicia Sesión
        </Link>
      </div>
    </form>
  );
}
