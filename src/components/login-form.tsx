'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth as firebaseAuth, isFirebaseConnected } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Terminal } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // MODO DE DESARROLLO: Si Firebase no está conectado, simula el login y redirige.
    if (!isFirebaseConnected) {
      toast({
        title: 'Modo de Desarrollo',
        description: 'Iniciando sesión simulada para desarrollo de UI.',
      });
      router.push('/dashboard');
      // No necesitamos poner setIsLoading(false) porque la página va a cambiar.
      return;
    }

    // --- Lógica de Firebase real ---
    if (!firebaseAuth || !db) {
       toast({
        variant: 'destructive',
        title: 'Error de Firebase',
        description: 'Los servicios de Firebase no están disponibles.',
        duration: 5000,
      });
      setIsLoading(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
        toast({ variant: 'destructive', title: 'Error', description: 'Correo y contraseña son requeridos.' });
        setIsLoading(false);
        return;
    }
    
    try {
      const userCredential = await signInWithEmailAndPassword(firebaseAuth, email, password);
      const user = userCredential.user;

      const userDocRef = doc(db, 'USUARIOS', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists() && userDoc.data().aprobado) {
        toast({ title: '¡Bienvenido!', description: 'Has iniciado sesión correctamente.' });
        router.push('/dashboard');
      } else {
        await firebaseAuth.signOut();
        toast({
          variant: 'destructive',
          title: 'Acceso Denegado',
          description: 'Tu cuenta aún no ha sido aprobada por un administrador.',
        });
      }
    } catch (error: any) {
      console.error('Login Error:', error);
      let message = 'Ocurrió un error al iniciar sesión. Verifica tus credenciales.';
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = 'El correo electrónico o la contraseña son incorrectos.';
      }
      toast({
        variant: 'destructive',
        title: 'Error de Autenticación',
        description: message,
      });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
      {!isFirebaseConnected && (
         <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Modo Offline / Desarrollo</AlertTitle>
          <AlertDescription>
            Firebase no está configurado. El inicio de sesión será simulado para permitir el desarrollo de la interfaz.
          </AlertDescription>
        </Alert>
      )}
      <form onSubmit={handleLogin} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Correo electrónico</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="nombre@ejemplo.com"
            required
            defaultValue="admin@elevate.com"
            disabled={isLoading && isFirebaseConnected}
          />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="password">Contraseña</Label>
            <Link
              href="#"
              className="ml-auto inline-block text-sm underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <Input id="password" name="password" type="password" required defaultValue="password" disabled={isLoading && isFirebaseConnected} />
        </div>
        <div className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <label
                htmlFor="remember"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Recuérdame
              </label>
          </div>
        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? 'Iniciando sesión...' : (isFirebaseConnected ? 'Iniciar Sesión' : 'Entrar (Modo Desarrollo)')}
        </Button>
        <Button variant="outline" className="w-full" disabled={!isFirebaseConnected}>
          Iniciar Sesión con SSO de la Empresa
        </Button>
      </form>
    </>
  );
}
