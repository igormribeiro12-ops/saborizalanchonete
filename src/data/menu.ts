export type CategoryId =
  | "salgados"
  | "lanches-assados"
  | "sanduiches"
  | "cuscuz"
  | "tapiocas"
  | "sucos-naturais"
  | "vitaminas"
  | "bebidas"
  | "bebidas-quentes";

export type IllustrationKind =
  | "pastel"
  | "pastel-vento"
  | "coxinha"
  | "coxinha-mandioca"
  | "enroladinho"
  | "empada"
  | "assados"
  | "mini-pizza"
  | "pao-de-queijo"
  | "bolo"
  | "misto"
  | "cuscuz"
  | "tapioca"
  | "suco-copo"
  | "suco-jarra"
  | "vitamina"
  | "refri-lata"
  | "refri-600"
  | "refri-1l"
  | "agua"
  | "agua-gas"
  | "energetico"
  | "cafe"
  | "cafe-com-leite"
  | "toddy";

export interface Category {
  id: CategoryId;
  nome: string;
  descricao: string;
}

export interface ItemVariation {
  rotulo: string;
  opcoes: readonly string[];
  obrigatoria: true;
}

export interface MenuItem {
  id: string;
  nome: string;
  categoria: CategoryId;
  preco: number | null;
  consultarPreco: boolean;
  descricao: string;
  observacao?: string;
  variacao?: ItemVariation;
  ilustracao: IllustrationKind;
  variacaoPadrao?: string;
}

export const empresa = {
  nome: "Saboriza Lanchonete",
  marca: "Saboriza",
  instagram: "@saboriza.lanchonete",
  instagramUrl: "https://www.instagram.com/saboriza.lanchonete/",
  instagramDirect: "https://ig.me/m/saboriza.lanchonete",
  slogan: "O sabor que conquista!",
  sloganApoio: "Feito com carinho e sabor!",
  horario: {
    dias: "Todos os dias",
    abertura: "6:30h",
    fechamento: "19:30h",
    aberturaDigital: "06:30",
    fechamentoDigital: "19:30",
    texto: "Todos os dias, das 6:30h às 19:30h",
    horasPorDia: 13,
  },
  endereco: {
    bairro: "Jardim Europa I",
    logradouro: "Av. Antônio Benedito de Almeida, Qd. 2A, Lt. 12",
    cidade: "Canaã dos Carajás",
    uf: "PA",
    referencia: "Em frente ao Posto Dois Irmãos",
    completo:
      "Jardim Europa I — Av. Antônio Benedito de Almeida, Qd. 2A, Lt. 12 — Canaã dos Carajás - PA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "Av. Antônio Benedito de Almeida, Jardim Europa I, Canaã dos Carajás - PA",
      ),
  },
} as const;

export const categorias: readonly Category[] = [
  {
    id: "salgados",
    nome: "Salgados",
    descricao: "Fritos na hora, sequinhos e dourados.",
  },
  {
    id: "lanches-assados",
    nome: "Lanches Assados",
    descricao: "Fornadas do dia: pergunte o que acabou de sair.",
  },
  {
    id: "sanduiches",
    nome: "Sanduíches",
    descricao: "Na chapa, com pão tostadinho.",
  },
  {
    id: "cuscuz",
    nome: "Cuscuz",
    descricao: "Soltinho, quentinho e bem servido.",
  },
  {
    id: "tapiocas",
    nome: "Tapiocas",
    descricao: "Goma fresca selada na chapa.",
  },
  {
    id: "sucos-naturais",
    nome: "Sucos Naturais",
    descricao: "Da fruta para o copo.",
  },
  {
    id: "vitaminas",
    nome: "Vitaminas",
    descricao: "Cremosa e reforçada.",
  },
  {
    id: "bebidas",
    nome: "Bebidas",
    descricao: "Geladas para acompanhar.",
  },
  {
    id: "bebidas-quentes",
    nome: "Bebidas Quentes",
    descricao: "Para começar o dia do jeito certo.",
  },
];

const saboresRecheioEspecial = ["Queijo e presunto", "Ovo com queijo"] as const;
const saboresRecheioPremium = [
  "Carne seca com queijo",
  "Frango desfiado com queijo",
] as const;
const saboresSuco = [
  "Acerola",
  "Goiaba",
  "Cajá",
  "Cupuaçu",
  "Laranja",
  "Abacaxi com hortelã",
] as const;

export const cardapio: readonly MenuItem[] = [
  {
    id: "pastel-carne",
    nome: "Pastel de carne",
    categoria: "salgados",
    preco: 7,
    consultarPreco: false,
    descricao: "Massa crocante com recheio de carne bem temperada.",
    ilustracao: "pastel",
  },
  {
    id: "pastel-presunto-queijo",
    nome: "Pastel de presunto e queijo",
    categoria: "salgados",
    preco: 7,
    consultarPreco: false,
    descricao: "Clássico de lanchonete: presunto e queijo derretido.",
    ilustracao: "pastel",
  },
  {
    id: "coxinha-frango",
    nome: "Coxinha de frango",
    categoria: "salgados",
    preco: 7,
    consultarPreco: false,
    descricao: "Casquinha dourada e recheio cremoso de frango.",
    ilustracao: "coxinha",
  },
  {
    id: "coxinha-mandioca",
    nome: "Coxinha de massa de mandioca",
    categoria: "salgados",
    preco: 8,
    consultarPreco: false,
    descricao: "Massa de mandioca macia por dentro e crocante por fora.",
    ilustracao: "coxinha-mandioca",
  },
  {
    id: "enroladinho-salsicha",
    nome: "Enroladinho de salsicha",
    categoria: "salgados",
    preco: 7,
    consultarPreco: false,
    descricao: "Salsicha envolvida em massa fofinha e dourada.",
    ilustracao: "enroladinho",
  },
  {
    id: "empada",
    nome: "Empada",
    categoria: "salgados",
    preco: 8,
    consultarPreco: false,
    descricao: "Massa amanteigada que desmancha na boca.",
    ilustracao: "empada",
  },
  {
    id: "pastel-vento",
    nome: "Pastel de vento",
    categoria: "salgados",
    preco: 6,
    consultarPreco: false,
    descricao: "Levinho, estufado e sequinho.",
    ilustracao: "pastel-vento",
  },
  {
    id: "salgados-assados",
    nome: "Salgados assados em geral",
    categoria: "lanches-assados",
    preco: null,
    consultarPreco: true,
    descricao: "Variedade de assados do dia, saindo do forno.",
    ilustracao: "assados",
  },
  {
    id: "mini-pizza",
    nome: "Mini pizza",
    categoria: "lanches-assados",
    preco: null,
    consultarPreco: true,
    descricao: "Massa macia, molho e queijo gratinado.",
    ilustracao: "mini-pizza",
  },
  {
    id: "pao-de-queijo",
    nome: "Pão de queijo",
    categoria: "lanches-assados",
    preco: null,
    consultarPreco: true,
    descricao: "Quentinho, com aquela casquinha leve.",
    ilustracao: "pao-de-queijo",
  },
  {
    id: "bolo-torta-fatia",
    nome: "Bolo e torta (fatia)",
    categoria: "lanches-assados",
    preco: null,
    consultarPreco: true,
    descricao: "Fatias generosas para adoçar o dia.",
    ilustracao: "bolo",
  },
  {
    id: "misto-quente",
    nome: "Misto quente",
    categoria: "sanduiches",
    preco: 7,
    consultarPreco: false,
    descricao: "Pão na chapa com presunto e queijo derretido.",
    observacao: "Consultar adicionais com valores disponíveis.",
    ilustracao: "misto",
  },
  {
    id: "cuscuz-simples",
    nome: "Cuscuz Simples (Manteiga)",
    categoria: "cuscuz",
    preco: 7,
    consultarPreco: false,
    descricao: "Cuscuz soltinho com manteiga derretendo por cima.",
    ilustracao: "cuscuz",
    variacaoPadrao: "Manteiga",
  },
  {
    id: "cuscuz-especial",
    nome: "Cuscuz especial",
    categoria: "cuscuz",
    preco: 9,
    consultarPreco: false,
    descricao: "Cuscuz quentinho com recheio à sua escolha.",
    variacao: { rotulo: "Sabor", opcoes: saboresRecheioEspecial, obrigatoria: true },
    ilustracao: "cuscuz",
  },
  {
    id: "cuscuz-premium",
    nome: "Cuscuz premium",
    categoria: "cuscuz",
    preco: 12,
    consultarPreco: false,
    descricao:
      "Cuscuz quentinho e soltinho preparado na hora, servido com recheio generoso à sua escolha.",
    variacao: { rotulo: "Sabor", opcoes: saboresRecheioPremium, obrigatoria: true },
    ilustracao: "cuscuz",
  },
  {
    id: "tapioca-simples",
    nome: "Tapioca Simples (manteiga)",
    categoria: "tapiocas",
    preco: 7,
    consultarPreco: false,
    descricao: "Goma fresquinha com manteiga, simples e gostosa.",
    ilustracao: "tapioca",
    variacaoPadrao: "Manteiga",
  },
  {
    id: "tapioca-especial",
    nome: "Tapioca especial",
    categoria: "tapiocas",
    preco: 9,
    consultarPreco: false,
    descricao: "Tapioca selada na chapa com recheio à sua escolha.",
    variacao: { rotulo: "Sabor", opcoes: saboresRecheioEspecial, obrigatoria: true },
    ilustracao: "tapioca",
  },
  {
    id: "tapioca-premium",
    nome: "Tapioca premium",
    categoria: "tapiocas",
    preco: 12,
    consultarPreco: false,
    descricao: "Goma fresquinha selada na chapa, crocante por fora e macia por dentro.",
    variacao: { rotulo: "Sabor", opcoes: saboresRecheioPremium, obrigatoria: true },
    ilustracao: "tapioca",
  },
  {
    id: "suco-400",
    nome: "Suco Natural 400ml (copo)",
    categoria: "sucos-naturais",
    preco: 8,
    consultarPreco: false,
    descricao: "Suco feito com a fruta, servido no copo.",
    variacao: { rotulo: "Sabor", opcoes: saboresSuco, obrigatoria: true },
    ilustracao: "suco-copo",
  },
  {
    id: "suco-500",
    nome: "Suco Natural 500ml (jarra)",
    categoria: "sucos-naturais",
    preco: 10,
    consultarPreco: false,
    descricao: "A jarra para quem quer mais: fruta de verdade, bem gelada.",
    variacao: { rotulo: "Sabor", opcoes: saboresSuco, obrigatoria: true },
    ilustracao: "suco-jarra",
  },
  {
    id: "vitamina-500",
    nome: "Vitamina 500ml",
    categoria: "vitaminas",
    preco: 12,
    consultarPreco: false,
    descricao: "Cremosa, batida na hora e bem reforçada.",
    ilustracao: "vitamina",
  },
  {
    id: "refrigerante-lata",
    nome: "Refrigerante lata",
    categoria: "bebidas",
    preco: 6,
    consultarPreco: false,
    descricao: "Lata 350ml bem gelada.",
    ilustracao: "refri-lata",
  },
  {
    id: "refrigerante-600",
    nome: "Refrigerante 600ml",
    categoria: "bebidas",
    preco: 8,
    consultarPreco: false,
    descricao: "Garrafa de 600ml gelada.",
    ilustracao: "refri-600",
  },
  {
    id: "refrigerante-1l",
    nome: "Refrigerante 1L",
    categoria: "bebidas",
    preco: 10,
    consultarPreco: false,
    descricao: "Garrafa de 1 litro para dividir.",
    ilustracao: "refri-1l",
  },
  {
    id: "agua-mineral",
    nome: "Água mineral",
    categoria: "bebidas",
    preco: 3,
    consultarPreco: false,
    descricao: "Água mineral sem gás.",
    ilustracao: "agua",
  },
  {
    id: "agua-com-gas",
    nome: "Água com gás",
    categoria: "bebidas",
    preco: 5,
    consultarPreco: false,
    descricao: "Água mineral gaseificada.",
    ilustracao: "agua-gas",
  },
  {
    id: "energetico",
    nome: "Energético",
    categoria: "bebidas",
    preco: 10,
    consultarPreco: false,
    descricao: "Lata gelada para recarregar.",
    ilustracao: "energetico",
  },
  {
    id: "cafe-pequeno",
    nome: "Café pequeno",
    categoria: "bebidas-quentes",
    preco: 3,
    consultarPreco: false,
    descricao: "Cafezinho passado, forte e quentinho.",
    ilustracao: "cafe",
  },
  {
    id: "cafe-com-leite",
    nome: "Café com leite",
    categoria: "bebidas-quentes",
    preco: 5,
    consultarPreco: false,
    descricao: "Café passado com leite quente, no copo.",
    ilustracao: "cafe-com-leite",
  },
  {
    id: "leite-com-toddy",
    nome: "Leite com Toddy",
    categoria: "bebidas-quentes",
    preco: 5,
    consultarPreco: false,
    descricao: "Leite quente com achocolatado Toddy.",
    ilustracao: "toddy",
  },
];

export const destaquesIds = [
  "coxinha-mandioca",
  "tapioca-premium",
  "cuscuz-premium",
  "suco-500",
] as const;

export const totalItens = cardapio.length;
export const totalCategorias = categorias.length;

export function getItem(id: string): MenuItem {
  const item = cardapio.find((i) => i.id === id);
  if (!item) throw new Error(`Item não encontrado no cardápio: ${id}`);
  return item;
}

export function itensPorCategoria(categoria: CategoryId): MenuItem[] {
  return cardapio.filter((i) => i.categoria === categoria);
}

export function formatBRL(valor: number): string {
  const [inteiro, centavos] = Math.abs(valor).toFixed(2).split(".");
  const milhar = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${valor < 0 ? "-" : ""}R$ ${milhar},${centavos}`;
}

export function precoLabel(item: Pick<MenuItem, "preco" | "consultarPreco">): string {
  if (item.consultarPreco || item.preco === null) return "Consultar preço";
  return formatBRL(item.preco);
}
