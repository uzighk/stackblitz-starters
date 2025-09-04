import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

export const metadata: Metadata = {
  title: 'Sobre | SuaMarca',
  description: 'Saiba mais sobre a SuaMarca e nosso propósito.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header>
          <h1 className="text-4xl font-bold tracking-tight">Sobre</h1>
          <p className="mt-2 text-zinc-600 max-w-2xl">
            Somos apaixonados por criar experiências digitais elegantes, acessíveis e de alta
            performance. Conheça nossa missão, valores e o que nos move.
          </p>
        </header>

        <section className="mt-10 grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Missão</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-600">
              Capacitar negócios a lançarem produtos com velocidade e qualidade, usando
              interfaces que convertem e encantam.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Valores</CardTitle>
            </CardHeader>
            <CardContent className="text-zinc-600">
              Transparência, excelência, foco no usuário e melhoria contínua.
            </CardContent>
          </Card>
        </section>

        <section className="mt-10">
          <div className="flex items-center gap-3">
            <Button className="rounded-xl" type="button">Fale com a gente</Button>
            <a href="/" className="text-sm text-zinc-600 underline">Voltar para a Home</a>
          </div>
        </section>
      </div>
    </main>
  );
}

