'use client';
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Check, ArrowRight, Sparkles, Shield, TrendingUp, Zap, Star, Mail, Phone, MapPin } from "lucide-react";

// Simple utility components
const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-white/60 backdrop-blur border-black/10">
    {children}
  </span>
);

export default function LandingPage() {
  const [email, setEmail] = useState("");

  // Slots de imagens (troque as URLs por imagens geradas por IA)
  const IMAGES = {
    hero: "data:image/webp;base64,UklGRsSIAABXRUJQVlA4ILiIAABwcQKdASqAA...TRIMMED_FOR_BREVITY...C50zvLXeKWStL2THRrBIoiqmHFxqsRkWRglhQOw43lQIWC+ZewsGeoAAAA==",
    showcase: [
      "https://placehold.co/600x450/png?text=IA+1",
      "https://placehold.co/600x450/png?text=IA+2",
      "https://placehold.co/600x450/png?text=IA+3",
      "https://placehold.co/600x450/png?text=IA+4",
    ],
    avatars: [
      "https://placehold.co/80x80/png?text=A1",
      "https://placehold.co/80x80/png?text=A2",
      "https://placehold.co/80x80/png?text=A3",
    ],
  } as const;

  const featureItems = [
    { icon: Sparkles, title: "Design elegante", desc: "Interface moderna com foco na conversão e performance." },
    { icon: Shield, title: "Seguro por padrão", desc: "Boas práticas de segurança e acessibilidade inclusas." },
    { icon: TrendingUp, title: "Pronto para escalar", desc: "Estrutura pensada para crescer junto com seu negócio." },
    { icon: Zap, title: "Rápido como um raio", desc: "Carregamento otimizado e UX responsiva." },
  ];

  const plans = [
    {
      name: "Starter",
      price: "R$ 0",
      tag: "Ideal para testar",
      features: ["Seção hero", "3 benefícios", "CTA simples", "Responsivo"],
      cta: "Começar",
      popular: false,
    },
    {
      name: "Pro",
      price: "R$ 149",
      tag: "Mais popular",
      features: ["Tudo do Starter", "Depoimentos", "Pricing", "FAQ"],
      cta: "Assinar Pro",
      popular: true,
    },
    {
      name: "Business",
      price: "R$ 499",
      tag: "Para equipes",
      features: ["Tudo do Pro", "Integração CRM", "Suporte prioritário", "Componentes extras"],
      cta: "Falar com vendas",
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white text-zinc-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-zinc-200/60">
        <Section className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-zinc-900 text-white grid place-items-center">
              <Star className="h-4 w-4" />
            </div>
            <span className="font-semibold tracking-tight">SuaMarca</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
            <a href="#features" className="hover:text-zinc-900">Recursos</a>
            <a href="#showcase" className="hover:text-zinc-900">Exemplos</a>
            <a href="#pricing" className="hover:text-zinc-900">Planos</a>
            <a href="#faq" className="hover:text-zinc-900">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden sm:inline-flex">Entrar</Button>
            <Button className="rounded-2xl">Começar agora</Button>
          </div>
        </Section>
      </header>

      {/* Hero */}
      <Section className="pt-16 pb-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
              <Badge>Novo • Template pronto para converter</Badge>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900">
                Construa uma landing page <span className="underline decoration-wavy decoration-amber-400">incrível</span> em minutos
              </h1>
              <p className="text-lg text-zinc-600 max-w-xl">
                Um layout minimalista, rápido e pensado para aumentar a conversão. Personalize o texto, adicione suas imagens e publique.
              </p>
              <form
                onSubmit={(e) => { e.preventDefault(); alert(`Obrigado! Enviaremos novidades para: ${email}`); }}
                className="flex flex-col sm:flex-row gap-3 max-w-xl"
              >
                <input
                  className="w-full flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-amber-400/60"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                />
                <Button type="submit" className="rounded-xl">
                  Quero experimentar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
              <div className="flex items-center gap-6 opacity-80">
                <img alt="Logo A" className="h-6" src="https://placehold.co/100x24/png" />
                <img alt="Logo B" className="h-6" src="https://placehold.co/100x24/png" />
                <img alt="Logo C" className="h-6" src="https://placehold.co/100x24/png" />
              </div>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="relative">
              <div className="absolute -inset-4 -z-10 bg-amber-200/40 blur-2xl rounded-3xl" />
              <div className="aspect-[4/3] w-full rounded-3xl border border-zinc-200 bg-white shadow-sm overflow-hidden grid place-items-center">
                <div className="p-6 text-center">
                  <div className="h-40 w-64 mx-auto rounded-xl bg-zinc-100 mb-4" />
                  <div className="h-3 w-2/3 mx-auto rounded bg-zinc-100 mb-2" />
                  <div className="h-3 w-1/2 mx-auto rounded bg-zinc-100" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Features */}
      <Section id="features" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight">Tudo que você precisa</h2>
          <p className="text-zinc-600">Componentes prontos, acessíveis e fáceis de editar.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureItems.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="rounded-2xl shadow-sm">
              <CardHeader>
                <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-800 grid place-items-center">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-4 text-xl">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-zinc-600">{desc}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Showcase */}
      <Section id="showcase" className="py-16">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold">Destaque o valor do seu produto</h3>
            <p className="text-zinc-600">Mostre casos de uso, números e resultados que importam. Troque as caixas por screenshots ou animações do seu app/serviço.</p>
            <ul className="space-y-2 text-zinc-700">
              {["Layout flexível e modular", "Copy orientada a resultado", "Padrões de UX comprovados"].map((item) => (
                <li key={item} className="flex items-start gap-2"><Check className="h-5 w-5 mt-0.5" /> {item}</li>
              ))}
            </ul>
            <div className="flex gap-3 pt-2">
              <Button className="rounded-xl">Criar conta</Button>
              <Button variant="outline" className="rounded-xl">Falar com vendas</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-40 rounded-2xl bg-zinc-100 border border-zinc-200" />
            <div className="h-40 rounded-2xl bg-zinc-100 border border-zinc-200" />
            <div className="h-40 rounded-2xl bg-zinc-100 border border-zinc-200" />
            <div className="h-40 rounded-2xl bg-zinc-100 border border-zinc-200" />
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight">Clientes felizes</h2>
          <p className="text-zinc-600">Resultados reais de pessoas reais.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map((i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">“A conversão aumentou 32% em 2 semanas.”</CardTitle>
              </CardHeader>
              <CardContent className="text-zinc-600">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-10 w-10 rounded-full bg-zinc-100" />
                  <div>
                    <div className="font-medium">Ana Lima</div>
                    <div className="text-xs text-zinc-500">Head de Marketing</div>
                  </div>
                </div>
                <div className="flex gap-1" aria-label="5 estrelas">
                  {[...Array(5)].map((_, idx) => <Star key={idx} className="h-4 w-4 fill-amber-400" />)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight">Planos simples e transparentes</h2>
          <p className="text-zinc-600">Pague apenas pelo que precisa. Sem letras miúdas.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan.name} className={`rounded-2xl shadow-sm ${plan.popular ? 'border-amber-300' : ''}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{plan.name}</CardTitle>
                  {plan.popular && <Badge>Mais popular</Badge>}
                </div>
                <div className="text-3xl font-extrabold mt-2">{plan.price}
                  <span className="text-sm text-zinc-500 font-normal">/mês</span>
                </div>
                <div className="text-xs text-zinc-500">{plan.tag}</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-zinc-700"><Check className="h-5 w-5 mt-0.5" /> {f}</li>
                  ))}
                </ul>
                <Button className="w-full rounded-xl">{plan.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight">Perguntas frequentes</h2>
          <p className="text-zinc-600">Tudo que você quer saber, em um só lugar.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { q: "Posso usar este template comercialmente?", a: "Sim! Você pode personalizar e publicar em projetos pessoais ou comerciais." },
            { q: "Preciso de código para editar?", a: "Não necessariamente. Troque textos e imagens. Para funcionalidades extras, edite o componente." },
            { q: "É otimizado para SEO?", a: "Estrutura semântica e performance de base. Adapte metatags conforme sua marca." },
            { q: "Como faço o deploy?", a: "Hospede em Vercel, Netlify ou similar. Integre seu domínio e pronto." },
          ].map(({ q, a }) => (
            <Card key={q} className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">{q}</CardTitle>
              </CardHeader>
              <CardContent className="text-zinc-600">{a}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact CTA */}
      <Section className="py-16">
        <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-white to-amber-50 p-8 md:p-12 text-center">
          <div className="mx-auto max-w-2xl space-y-4">
            <h3 className="text-2xl md:text-3xl font-semibold">Pronto para lançar sua página?</h3>
            <p className="text-zinc-600">Fale com a gente e vamos tirar sua ideia do papel.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button className="rounded-xl"><Mail className="mr-2 h-4 w-4" /> Contato por e-mail</Button>
              <Button variant="outline" className="rounded-xl"><Phone className="mr-2 h-4 w-4" /> Agendar uma call</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="mt-16 border-t border-zinc-200/80">
        <Section className="py-10 grid md:grid-cols-3 gap-8 text-sm text-zinc-600">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-2xl bg-zinc-900 text-white grid place-items-center">
                <Star className="h-4 w-4" />
              </div>
              <span className="font-semibold tracking-tight text-zinc-900">SuaMarca</span>
            </div>
            <p>© {new Date().getFullYear()} SuaMarca. Todos os direitos reservados.</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="font-medium text-zinc-900 mb-2">Produto</div>
              <ul className="space-y-1">
                <li><a href="#features">Recursos</a></li>
                <li><a href="#pricing">Preços</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <div className="font-medium text-zinc-900 mb-2">Empresa</div>
              <ul className="space-y-1">
                <li>Sobre</li>
                <li>Carreiras</li>
                <li>Blog</li>
              </ul>
            </div>
            <div>
              <div className="font-medium text-zinc-900 mb-2">Contato</div>
              <ul className="space-y-1">
                <li className="flex items-center gap-1"><Mail className="h-4 w-4" /> contato@suamarca.com</li>
                <li className="flex items-center gap-1"><Phone className="h-4 w-4" /> +55 (00) 0000-0000</li>
                <li className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Remoto</li>
              </ul>
            </div>
          </div>
          <div className="md:text-right">
            <div className="text-zinc-500">Feito com ❤️ usando React + Tailwind.</div>
          </div>
        </Section>
      </footer>
    </div>
  );
}
