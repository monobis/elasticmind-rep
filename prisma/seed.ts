import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";

const prisma = new PrismaClient();

async function cleanTables() {
  await prisma.reply.deleteMany({});
  await prisma.article.deleteMany({});
  await prisma.message.deleteMany({});
  await prisma.admin.deleteMany({});
}

async function main() {
  await cleanTables();

  const hashedPassword = await argon2.hash("senha123");

  await prisma.admin.upsert({
    where: { email: "admin@elasticmind.com.br" },
    update: {},
    create: {
      email: "admin@elasticmind.com.br",
      password: hashedPassword,
    },
  });

  await prisma.article.createMany({
    data: [
      {
        title: "Como automatizar cobranças e reduzir inadimplência em 60%",
        description:
          "Descubra como clínicas e prestadores de serviço estão usando automações de cobrança para recuperar receita perdida sem esforço manual.",
        content: `<h2>O problema da inadimplência</h2><p>A inadimplência é um dos maiores desafios enfrentados por pequenas e médias empresas no Brasil. Segundo dados do Serasa, mais de 60 milhões de brasileiros estão com alguma pendência financeira.</p><h2>A solução: automação de cobranças</h2><p>Com o uso de ferramentas de automação, é possível enviar lembretes automáticos por WhatsApp, e-mail e SMS antes do vencimento, reduzindo drasticamente a taxa de inadimplência.</p><h2>Resultados reais</h2><p>Nossos clientes relatam redução de até 60% na inadimplência após a implementação de fluxos automáticos de cobrança integrados ao sistema de gestão.</p>`,
        slug: "como-automatizar-cobrancas-reduzir-inadimplencia",
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
        published: true,
      },
      {
        title:
          "Canal próprio de delivery: como sair do iFood sem perder clientes",
        description:
          "Entenda por que restaurantes estão migrando para canais próprios de pedido e como fazer essa transição sem sacrificar o volume de vendas.",
        content: `<h2>A dependência das plataformas</h2><p>Muitos restaurantes entregam até 30% do faturamento para plataformas de delivery em taxas e comissões. Isso corrói a margem de forma silenciosa.</p><h2>Canal próprio como solução</h2><p>Desenvolver um canal de pedidos próprio — seja um app, site ou link de WhatsApp — permite recuperar essa margem e construir um relacionamento direto com o cliente.</p><blockquote>A Elasticmind transformou nossa operação. Saímos do iFood para canal próprio em menos de 2 semanas.</blockquote><h2>Como fazer a transição</h2><p>O segredo está em migrar a base de clientes gradualmente, oferecendo benefícios exclusivos para quem pede diretamente. Com a estratégia certa, a transição é suave e lucrativa.</p>`,
        slug: "canal-proprio-delivery-sair-ifood",
        image:
          "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800",
        published: true,
      },
      {
        title:
          "SaaS sob medida: quando vale a pena desenvolver seu próprio software",
        description:
          "Ferramentas genéricas nem sempre atendem as necessidades específicas do seu negócio. Saiba quando investir em um sistema próprio faz sentido financeiro.",
        content: `<h2>O problema das ferramentas genéricas</h2><p>Planilhas, ferramentas prontas e sistemas de prateleira resolvem 80% dos problemas — mas o gargalo do negócio quase sempre está nos 20% restantes.</p><h2>Sinais de que você precisa de software próprio</h2><p>Se você está integrando mais de 3 ferramentas para um único processo, perdendo tempo em workarounds manuais ou pagando por funcionalidades que nunca usa, pode ser hora de considerar um sistema sob medida.</p><h2>O ROI do desenvolvimento próprio</h2><p>Ao contrário do que parece, desenvolver software próprio pode ser mais barato no longo prazo do que acumular assinaturas de SaaS genéricos — especialmente quando o sistema se torna uma vantagem competitiva.</p>`,
        slug: "saas-sob-medida-quando-vale-a-pena",
        image:
          "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
        published: false,
      },
      {
        title:
          "Agenda inteligente: como clínicas estão eliminando faltas e no-shows",
        description:
          "Confirmações automáticas, lembretes e reagendamento simplificado. Veja como uma agenda bem configurada pode mudar completamente a operação de uma clínica.",
        content: `<h2>O custo invisível das faltas</h2><p>Em clínicas e consultórios, cada no-show representa receita perdida que dificilmente é recuperada. O horário vago não pode ser revendido como um produto em estoque.</p><h2>Automação de confirmações</h2><p>Com confirmações automáticas via WhatsApp 48h e 24h antes da consulta, clientes têm a oportunidade de cancelar ou reagendar com antecedência — liberando o horário para outro paciente.</p><h2>Resultados esperados</h2><p>Clínicas que implementam esse fluxo relatam redução de 40% a 70% no índice de faltas, além de melhora significativa na experiência do paciente.</p>`,
        slug: "agenda-inteligente-clinicas-eliminar-faltas",
        image:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
        published: true,
      },
    ],
  });

  await prisma.message.createMany({
    data: [
      {
        name: "Carlos Mendes",
        email: "carlos.mendes@gmail.com",
        phone: "(11) 98765-4321",
        service: "Soluções",
        comment:
          "Olá, tenho um restaurante e gostaria de entender como posso criar um canal de pedidos próprio. Atualmente pago muita taxa no iFood.",
      },
      {
        name: "Agência Pulse Digital",
        email: "contato@pulsedigital.com.br",
        phone: "(21) 3042-8800",
        service: "Parcerias e Vendas",
        comment:
          "Somos uma agência de marketing digital e gostaríamos de entender possibilidades de parceria para oferecer as soluções da Elasticmind aos nossos clientes.",
      },
      {
        name: "Dra. Ana Lima",
        email: "ana.lima@clinicafisio.com.br",
        phone: "(31) 99812-3344",
        service: "Soluções",
        comment:
          "Preciso de um sistema de agendamento para minha clínica de fisioterapia. Tenho muita falta de pacientes e quero automatizar as confirmações.",
      },
      {
        name: "Rodrigo Tavares",
        email: "rodrigo.tavares@dev.io",
        phone: null,
        service: "Carreiras",
        comment:
          "Tenho experiência com desenvolvimento Next.js e Node.js e gostaria de saber se há oportunidades em aberto na empresa.",
      },
      {
        name: "Fernanda Costa",
        email: "fernanda.costa@hotmail.com",
        phone: "(47) 98001-5577",
        service: "Outro",
        comment: null,
      },
      {
        name: "Instituto Lingua Viva",
        email: "admin@linguaviva.com.br",
        phone: "(51) 3322-9900",
        service: "Soluções",
        comment:
          "Tenho uma escola de idiomas e preciso de um sistema para gestão de matrículas, cobranças recorrentes e controle de presença. Gostaria de agendar uma conversa.",
      },
    ],
  });

  console.log("Seed concluído.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
