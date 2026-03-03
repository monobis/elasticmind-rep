import ArticleImage from "@/../public/immage-tecnology.jpg";
import PeapleImage from "@/../public/peaple-image.jpeg";
import BlogBanner from "@/../public/blog-banner.webp";
import {
  ArticleCategory,
  IArticle,
  IBlogPost,
  IBusiness,
  IFeedback,
  IPriority,
  IService,
} from "./IData";
import {
  ShoppingCart,
  Truck,
  Calendar,
  CreditCard,
  Code,
  Zap,
} from "react-feather";

export const priorities: IPriority[] = [
  {
    id: "a3bb189e-8bf9-3888-9912-ace4e6543002",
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
    id: "9b1deb24-79c2-42c8-9529-3e657d841e1d",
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
    id: "c4b30c29-b91d-4b4a-8a48-0f67c52557b3",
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

export const articles: IArticle[] = [
  {
    id: "a3bb189e-8bf9-3888-9912-ace4e6543001",
    image: ArticleImage,
    sector: "tecnologia",
    title: "Como sair do marketplace e criar seu canal de vendas próprio",
    description:
      "Dependência de plataformas de terceiros custa caro. Veja como estruturar sua loja digital e recuperar a margem que você deixa no marketplace todo mês.",
    author: "Elasticmind",
    authorPosition: "Time de Produto",
    category: ArticleCategory.Latest,
    principal: true,
  },
  {
    id: "9b1deb24-79c2-42c8-9529-3e657d841e1e",
    image: ArticleImage,
    sector: "automação",
    title: "5 formas de reduzir inadimplência com automação",
    description:
      "Cobrar manualmente é ineficiente e constrangedor. Conheça as automações que estão ajudando prestadores de serviço a recuperar pagamentos em aberto sem esforço.",
    author: "Elasticmind",
    authorPosition: "Time de Produto",
    category: ArticleCategory.Elasticmind,
    principal: false,
  },
  {
    id: "c4b30c29-b91d-4b4a-8a48-0f67c52557b4",
    image: ArticleImage,
    sector: "ia",
    title: "IA no comercial: onde vale a pena e por onde começar",
    description:
      "Nem toda empresa precisa de IA em tudo. Mostramos os três pontos onde agentes inteligentes geram mais impacto em venda, atendimento e cobrança.",
    author: "Elasticmind",
    authorPosition: "Time de Produto",
    category: ArticleCategory.Elasticmind,
    principal: false,
  },
  {
    id: "1c708b10-11f4-4ecf-a5be-d48e65c0ac66",
    image: ArticleImage,
    sector: "saas",
    title: "Quando vale criar um SaaS próprio para o seu negócio",
    description:
      "Ferramentas genéricas nem sempre encaixam. Entenda quando faz sentido construir um sistema sob medida e o que considerar antes de começar o projeto.",
    author: "Elasticmind",
    authorPosition: "Time de Produto",
    category: ArticleCategory.Elasticmind,
    principal: false,
  },
  {
    id: "f8966f53-2c55-4e1d-9ef9-d6e88f1392a5",
    image: ArticleImage,
    sector: "delivery",
    title:
      "Canal próprio de delivery: autonomia e mais margem para o seu negócio",
    description:
      "Restaurantes e farmácias que migraram para canal próprio relatam aumento de margem e mais controle sobre a experiência do cliente.",
    author: "Elasticmind",
    authorPosition: "Time de Produto",
    category: ArticleCategory.Latest,
    principal: false,
  },
  {
    id: "b7f2244a-dc04-42f0-bff8-bb9e6d4b5e78",
    image: ArticleImage,
    sector: "cobrança",
    title: "Mini CRM: como organizar clientes e cobrança em um só lugar",
    description:
      "Pequenas empresas que centralizaram a gestão de clientes e pagamentos reduziram a inadimplência e ganharam mais previsibilidade de caixa.",
    author: "Elasticmind",
    authorPosition: "Time de Produto",
    category: ArticleCategory.Popular,
    principal: false,
  },
];

export const services: IService[] = [
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d496",
    title: "Plataforma de E-commerce",
    description:
      "Loja virtual pronta para negócios que precisam vender online com mais estrutura, checkout integrado e controle de pedidos. Ideal para lojas, marcas próprias e empresas que vendem de forma informal.",
    Icon: ShoppingCart,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d497",
    title: "Sistema de Delivery",
    description:
      "Canal próprio de pedidos para operações locais, com catálogo, painel administrativo, gestão de pedidos e pagamento online. Reduz dependência de marketplace e dá mais autonomia ao cliente.",
    Icon: Truck,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d498",
    title: "Atendimento, Agenda e Cobrança",
    description:
      "Estrutura para organizar atendimento, agenda, lembretes e acompanhamento de pagamento. Reduz inadimplência e dá mais controle sobre a rotina de clínicas, consultórios e serviços recorrentes.",
    Icon: Calendar,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d499",
    title: "Mini CRM de Clientes e Pagamentos",
    description:
      "Sistema web focado em cliente, cobrança e acompanhamento financeiro. Ajuda a controlar pendências e recuperar valores em aberto. Solução forte para quem ainda faz cobrança no manual.",
    Icon: CreditCard,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d500",
    title: "Projetos Sob Medida e SaaS",
    description:
      "Desenvolvimento de sistemas personalizados: criação de SaaS do zero, plataformas internas, portais operacionais, checkouts, recorrência e automação de processos ligados à venda e ao recebimento.",
    Icon: Code,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d501",
    title: "IA Aplicada",
    description:
      "Agentes e automações com IA conectados ao comercial, atendimento e cobrança. Aceleramos processos que impactam receita e eficiência: qualificação de leads, cobrança automatizada e suporte inteligente.",
    Icon: Zap,
  },
];

export const businesses: IBusiness[] = [
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    title: "Comércio e Varejo",
    description:
      "Empresas que vendem de forma informal ou querem estruturar um canal digital próprio. A Elasticmind profissionaliza a venda online, aumenta conversão e organiza o controle de pedidos.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d480",
    title: "Alimentação e Delivery",
    description:
      "Farmácias, restaurantes e conveniências que dependem de marketplace. Entregamos canal próprio de pedidos com catálogo, gestão e pagamento integrado para reduzir taxas e aumentar autonomia.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d481",
    title: "Saúde e Serviços Recorrentes",
    description:
      "Clínicas, consultórios e psicólogos que precisam organizar agenda, reduzir inadimplência e automatizar lembretes. Nossa plataforma de atendimento e cobrança foi desenhada para esse nicho.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d482",
    title: "Pequenas Empresas e Prestadores",
    description:
      "Prestadores de serviço que ainda fazem cobrança no manual e sofrem com inadimplência. O Mini CRM conecta cliente, cobrança e acompanhamento financeiro em um só lugar.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d483",
    title: "Startups e Produtos Digitais",
    description:
      "Empreendedores com ideia de produto digital que precisam de desenvolvimento, pagamento integrado e uma estrutura robusta para lançar. Construímos SaaS do zero com foco em crescimento.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d484",
    title: "Empresas em Transformação Digital",
    description:
      "Operações que querem modernizar atendimento, automatizar tarefas repetitivas e integrar IA ao comercial. Entregamos automação com foco em venda, eficiência e redução de custo operacional.",
  },
];

export const feedbacks: IFeedback[] = [
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d485",
    image: PeapleImage,
    description:
      "A Elasticmind transformou nossa operação de delivery. Saímos do iFood para canal próprio em menos de 2 semanas e já recuperamos a margem que perdíamos em taxa.",
    author: "Carlos M. — Dono de Restaurante",
    stars: 5,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d486",
    image: PeapleImage,
    description:
      "O sistema de agenda e cobrança reduziu minha inadimplência em mais de 60%. Os lembretes automáticos fazem o trabalho que eu não tinha tempo de fazer.",
    author: "Dra. Ana L. — Psicóloga",
    stars: 5,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d487",
    image: PeapleImage,
    description:
      "Precisávamos de um SaaS sob medida com pagamento recorrente. A equipe entendeu nossa operação do primeiro dia e entregou exatamente o que precisávamos.",
    author: "Rodrigo T. — CEO de Startup",
    stars: 5,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d488",
    image: PeapleImage,
    description:
      "O Mini CRM resolveu nossa bagunça de cobrança. Hoje sabemos exatamente quem deve, quanto e desde quando. Simples e direto ao ponto.",
    author: "Fernanda S. — Prestadora de Serviços",
    stars: 4,
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d489",
    image: PeapleImage,
    description:
      "A loja virtual ficou exatamente como precisávamos. Profissional, rápida e com checkout integrado. Nossa conversão melhorou muito desde o lançamento.",
    author: "Marcos V. — Lojista",
    stars: 5,
  },
];

export const blogPosts: IBlogPost[] = [
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d490",
    image: BlogBanner,
    title: "Como sair do marketplace e criar seu canal de vendas próprio",
    description:
      "Dependência de plataformas de terceiros custa caro. Veja como estruturar sua loja digital e recuperar a margem que você deixa no marketplace todo mês.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d491",
    image: BlogBanner,
    title: "5 formas de reduzir inadimplência com automação",
    description:
      "Cobrar manualmente é ineficiente e constrangedor. Conheça as automações que estão ajudando prestadores de serviço a recuperar pagamentos em aberto sem esforço.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d492",
    image: BlogBanner,
    title: "IA no comercial: onde vale a pena e por onde começar",
    description:
      "Nem toda empresa precisa de IA em tudo. Mostramos os três pontos onde agentes inteligentes geram mais impacto em venda, atendimento e cobrança.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d493",
    image: BlogBanner,
    title: "Quando vale criar um SaaS próprio para o seu negócio",
    description:
      "Ferramentas genéricas nem sempre encaixam. Entenda quando faz sentido construir um sistema sob medida e o que considerar antes de começar o projeto.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d494",
    image: BlogBanner,
    title:
      "Canal próprio de delivery: autonomia e mais margem para o seu negócio",
    description:
      "Restaurantes e farmácias que migraram para canal próprio relatam aumento de margem e mais controle sobre a experiência do cliente. Veja como funciona na prática.",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d495",
    image: BlogBanner,
    title: "Mini CRM: como organizar clientes e cobrança em um só lugar",
    description:
      "Pequenas empresas que centralizaram a gestão de clientes e pagamentos reduziram a inadimplência e ganharam mais previsibilidade de caixa.",
  },
];
