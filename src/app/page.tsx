"use client";

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function Home() {
  const [estado, setEstado] = useState('Conectando con Supabase...');
  const supabase = createClient();

  useEffect(() => {
    async function probar() {
      const { error } = await supabase.from('productos').select('id').limit(1);
      
      if (error) {
        setEstado(`Error: ${error.message} (Asegúrate de haber creado la tabla 'productos' en Supabase)`);
      } else {
        setEstado('✅ ¡Conexión exitosa con Supabase!');
      }
    }
    probar();
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white">
      <h1 className="text-3xl font-bold mb-6">Ferretería POS</h1>
      <div className="p-6 bg-slate-800 rounded-xl shadow-lg border border-slate-700 max-w-lg text-center">
        <p className="text-lg">{estado}</p>
      </div>
    </main>
  );
}