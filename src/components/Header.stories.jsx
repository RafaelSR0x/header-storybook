import Header from "./Header";

const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  argTypes: {
    onCtaClick: { action: "cta-click" },
  },
};

export default meta;

export const Default = {
  args: {
    logoText: "Atividade",
    logoHref: "#",
    navItems: ["Início", "Produtos", "Equipe", "Contato"],
    ctaLabel: "Começar agora",
  },
};

export const Compact = {
  args: {
    logoText: "Studio",
    logoHref: "#",
    navItems: ["Sobre", "Portfólio"],
    ctaLabel: "Agendar",
  },
};

export const WithLinks = {
  args: {
    logoText: "Navega",
    logoHref: "#",
    navItems: [
      { label: "Início", href: "#inicio" },
      { label: "Serviços", href: "#servicos" },
      { label: "Blog", href: "#blog" },
      { label: "Contato", href: "#contato" },
    ],
    ctaLabel: "Entrar",
  },
};

export const WithoutCta = {
  args: {
    logoText: "Minimal",
    logoHref: "#",
    navItems: ["Home", "Docs", "FAQ"],
    ctaLabel: "",
  },
};

export const LongNavigation = {
  args: {
    logoText: "Portal",
    logoHref: "#",
    navItems: [
      "Visão geral",
      "Recursos",
      "Planos",
      "Clientes",
      "Blog",
      "Contato",
    ],
    ctaLabel: "Testar",
  },
};
