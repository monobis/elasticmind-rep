import {
  ShoppingCart,
  Truck,
  Calendar,
  CreditCard,
  Code,
  Zap,
} from "react-feather";

// ─── PRIORITIES ────────────────────────────────────────────────────────────────
// Mapeado de: "Como apresentar a Elasticmind" + tabela de resumo do portfólio

export const priorities = [
  {
    id: 1,
    category: "Produtos",
    title: "Produtos Prontos",
    listDescription: [
      "Entram mais rápido e facilitam a abertura comercial",
      "Fáceis de adaptar ao nicho do cliente",
      "E-commerce, Delivery, Agenda e Mini CRM já estruturados",
      "Reduz tempo de implantação e custo inicial",
    ],
  },
  {
    id: 2,
    category: "Projetos",
    title: "Projetos Sob Medida",
    listDescription: [
      "Aumentam ticket e atendem operações específicas",
      "Criação de SaaS do zero para qualquer nicho",
      "Plataformas internas, portais e fluxos administrativos",
      "Integração com gateways de pagamento e recorrência",
    ],
  },
  {
    id: 3,
    category: "IA",
    title: "IA Aplicada ao Negócio",
    listDescription: [
      "Traz modernização com foco em venda, atendimento e cobrança",
      "Agentes de atendimento e qualificação de leads",
      "Cobrança automatizada e recuperação de pagamento",
      "Fluxos inteligentes para reduzir trabalho repetitivo",
    ],
  },
];

// ─── SERVICES ──────────────────────────────────────────────────────────────────
// Mapeado de: "Soluções principais" + "IA aplicada ao negócio"

export const services = [
  {
    id: 1,
    title: "Plataforma de E-commerce",
    description:
      "Loja virtual pronta para negócios que precisam vender online com mais estrutura, checkout integrado e controle de pedidos. Ideal para lojas, marcas próprias e empresas que vendem de forma informal.",
    Icon: ShoppingCart,
  },
  {
    id: 2,
    title: "Sistema de Delivery",
    description:
      "Canal próprio de pedidos para operações locais, com catálogo, painel administrativo, gestão de pedidos e pagamento online. Reduz dependência de marketplace e dá mais autonomia ao cliente.",
    Icon: Truck,
  },
  {
    id: 3,
    title: "Atendimento, Agenda e Cobrança",
    description:
      "Estrutura para organizar atendimento, agenda, lembretes e acompanhamento de pagamento. Reduz inadimplência e dá mais controle sobre a rotina de clínicas, consultórios e serviços recorrentes.",
    Icon: Calendar,
  },
  {
    id: 4,
    title: "Mini CRM de Clientes e Pagamentos",
    description:
      "Sistema web focado em cliente, cobrança e acompanhamento financeiro. Ajuda a controlar pendências e recuperar valores em aberto. Solução forte para quem ainda faz cobrança no manual.",
    Icon: CreditCard,
  },
  {
    id: 5,
    title: "Projetos Sob Medida e SaaS",
    description:
      "Desenvolvimento de sistemas personalizados: criação de SaaS do zero, plataformas internas, portais operacionais, checkouts, recorrência e automação de processos ligados à venda e ao recebimento.",
    Icon: Code,
  },
  {
    id: 6,
    title: "IA Aplicada",
    description:
      "Agentes e automações com IA conectados ao comercial, atendimento e cobrança. Aceleramos processos que impactam receita e eficiência: qualificação de leads, cobrança automatizada e suporte inteligente.",
    Icon: Zap,
  },
];

// ─── BUSINESSES ────────────────────────────────────────────────────────────────
// Mapeado de: "Como identificar oportunidades" + nichos mencionados no PDF

export const businesses = [
  {
    id: 1,
    title: "Comércio e Varejo",
    description:
      "Empresas que vendem de forma informal ou querem estruturar um canal digital próprio. A Elasticmind profissionaliza a venda online, aumenta conversão e organiza o controle de pedidos.",
  },
  {
    id: 2,
    title: "Alimentação e Delivery",
    description:
      "Farmácias, restaurantes e conveniências que dependem de marketplace. Entregamos canal próprio de pedidos com catálogo, gestão e pagamento integrado para reduzir taxas e aumentar autonomia.",
  },
  {
    id: 3,
    title: "Saúde e Serviços Recorrentes",
    description:
      "Clínicas, consultórios e psicólogos que precisam organizar agenda, reduzir inadimplência e automatizar lembretes. Nossa plataforma de atendimento e cobrança foi desenhada para esse nicho.",
  },
  {
    id: 4,
    title: "Pequenas Empresas e Prestadores",
    description:
      "Prestadores de serviço que ainda fazem cobrança no manual e sofrem com inadimplência. O Mini CRM conecta cliente, cobrança e acompanhamento financeiro em um só lugar.",
  },
  {
    id: 5,
    title: "Startups e Produtos Digitais",
    description:
      "Empreendedores com ideia de produto digital que precisam de desenvolvimento, pagamento integrado e uma estrutura robusta para lançar. Construímos SaaS do zero com foco em crescimento.",
  },
  {
    id: 6,
    title: "Empresas em Transformação Digital",
    description:
      "Operações que querem modernizar atendimento, automatizar tarefas repetitivas e integrar IA ao comercial. Entregamos automação com foco em venda, eficiência e redução de custo operacional.",
  },
];

// ─── FEEDBACKS ─────────────────────────────────────────────────────────────────
// Dados fictícios representativos — substitua por depoimentos reais

export const feedbacks = [
  {
    id: 1,
    image: "/images/feedbacks/client-1.jpg",
    description:
      "A Elasticmind transformou nossa operação de delivery. Saímos do iFood para canal próprio em menos de 2 semanas e já recuperamos a margem que perdíamos em taxa.",
    author: "Carlos M. — Dono de Restaurante",
    stars: 5,
  },
  {
    id: 2,
    image: "/images/feedbacks/client-2.jpg",
    description:
      "O sistema de agenda e cobrança reduziu minha inadimplência em mais de 60%. Os lembretes automáticos fazem o trabalho que eu não tinha tempo de fazer.",
    author: "Dra. Ana L. — Psicóloga",
    stars: 5,
  },
  {
    id: 3,
    image: "/images/feedbacks/client-3.jpg",
    description:
      "Precisávamos de um SaaS sob medida com pagamento recorrente. A equipe entendeu nossa operação do primeiro dia e entregou exatamente o que precisávamos.",
    author: "Rodrigo T. — CEO de Startup",
    stars: 5,
  },
  {
    id: 4,
    image: "/images/feedbacks/client-4.jpg",
    description:
      "O Mini CRM resolveu nossa bagunça de cobrança. Hoje sabemos exatamente quem deve, quanto e desde quando. Simples e direto ao ponto.",
    author: "Fernanda S. — Prestadora de Serviços",
    stars: 4,
  },
];

// ─── BLOG POSTS ────────────────────────────────────────────────────────────────
// Temas alinhados ao posicionamento da Elasticmind

export const blogPosts = [
  {
    id: 1,
    image: "/images/blog/ecommerce.jpg",
    title: "Como sair do marketplace e criar seu canal de vendas próprio",
    description:
      "Dependência de plataformas de terceiros custa caro. Veja como estruturar sua loja digital e recuperar a margem que você deixa no marketplace todo mês.",
  },
  {
    id: 2,
    image: "/images/blog/inadimplencia.jpg",
    title: "5 formas de reduzir inadimplência com automação",
    description:
      "Cobrar manualmente é ineficiente e constrangedor. Conheça as automações que estão ajudando prestadores de serviço a recuperar pagamentos em aberto sem esforço.",
  },
  {
    id: 3,
    image: "/images/blog/ia-comercial.jpg",
    title: "IA no comercial: onde vale a pena e por onde começar",
    description:
      "Nem toda empresa precisa de IA em tudo. Mostramos os três pontos onde agentes inteligentes geram mais impacto em venda, atendimento e cobrança.",
  },
  {
    id: 4,
    image: "/images/blog/saas.jpg",
    title: "Quando vale criar um SaaS próprio para o seu negócio",
    description:
      "Ferramentas genéricas nem sempre encaixam. Entenda quando faz sentido construir um sistema sob medida e o que considerar antes de começar o projeto.",
  },
  {
    id: 5,
    image: "/images/blog/delivery.jpg",
    title:
      "Canal próprio de delivery: autonomia e mais margem para o seu negócio",
    description:
      "Restaurantes e farmácias que migraram para canal próprio relatam aumento de margem e mais controle sobre a experiência do cliente. Veja como funciona na prática.",
  },
];
