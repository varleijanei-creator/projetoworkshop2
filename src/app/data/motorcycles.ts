// SELECTMOTO — dados mock. Conteúdo dinâmico (seria alimentado pelo Painel do Lojista).
// Fotos: assets locais enviados pelo usuário (importados como módulos) + Unsplash de apoio.

// Imagens reais enviadas pelo usuário. .jpe usa ?url pois não é extensão de asset padrão do Vite.
import imgNakedConcept from "../../imports/image-1.png";
import imgEbikeBlack from "../../imports/image.png";
import imgScooterCity from "../../imports/cw_470.png";
import imgPhoto1 from "../../imports/images.jpe?url";
import imgPhoto2 from "../../imports/images__1_.jpe?url";

export const LOCAL_MOTO_IMAGES = [
  imgNakedConcept,
  imgEbikeBlack,
  imgScooterCity,
  imgPhoto1,
  imgPhoto2,
];

export type Selo = "RARO" | "ÚLTIMA UNIDADE" | "NOVO" | "RESERVADO" | "EDIÇÃO LIMITADA" | null;
export type Categoria =
  | "Esportiva"
  | "Naked"
  | "Urbana"
  | "Adventure/Touring"
  | "Scooter"
  | "Off-road";
export type Status = "Publicado" | "Pausado" | "Rascunho";

export interface Motorcycle {
  id: string;
  marca: string;
  modelo: string;
  ano: number;
  km: number;
  cor: string;
  categoria: Categoria;
  selo: Selo;
  descricao: string;
  precoValor: number | null; // null => "Sob consulta"
  disponivel: boolean;
  status: Status;
  cadastro: string; // ISO date
  imagem: string;
  ficha: {
    motor: string;
    velocidadeMax: string;
    bateria: string; // kWh
    autonomiaKm: number;
    recarga: string;
    torque?: string;
  };
  bateriaKwh: number;
  destaques: string[];
}

export const WHATSAPP_NUMBER = "5511000000000";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPreco(valor: number | null): string {
  if (valor === null) return "Sob consulta";
  return "R$ " + valor.toLocaleString("pt-BR");
}

const IMG = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const MOTORCYCLES: Motorcycle[] = [
  {
    id: "zero-srs",
    marca: "Zero",
    modelo: "SR/S",
    ano: 2024,
    km: 800,
    cor: "Preto Grafite",
    categoria: "Esportiva",
    selo: "RARO",
    descricao:
      "Carenagem aerodinâmica em fibra de carbono, suspensão Showa ajustável e procedência impecável de primeiro dono.",
    precoValor: 189000,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-06-28",
    imagem: imgNakedConcept,
    ficha: {
      motor: "Síncrono de ímã permanente · 110 cv (82 kW) · 0–100 km/h em 3.4s",
      velocidadeMax: "200 km/h",
      bateria: "17.3 kWh",
      autonomiaKm: 259,
      recarga: "0–95% em 1h (carregador rápido opcional)",
    },
    bateriaKwh: 17.3,
    destaques: [
      "Carenagem aerodinâmica em fibra de carbono",
      "Suspensão Showa ajustável",
      "Rodas forjadas de liga leve",
      "Painel TFT conectado",
    ],
  },
  {
    id: "energica-ego",
    marca: "Energica",
    modelo: "Ego+",
    ano: 2023,
    km: 2100,
    cor: "Vermelho Corsa",
    categoria: "Esportiva",
    selo: "ÚLTIMA UNIDADE",
    descricao:
      "Motor elétrico de 340 Nm de torque. Histórico completo e revisão oficial.",
    precoValor: null,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-06-20",
    imagem: imgPhoto1,
    ficha: {
      motor: "Síncrono de ímã permanente · 145 cv",
      velocidadeMax: "240 km/h",
      bateria: "22.5 kWh",
      autonomiaKm: 250,
      recarga: "0–80% em 40 min (DC rápido)",
      torque: "340 Nm",
    },
    bateriaKwh: 22.5,
    destaques: [
      "Torque de 340 Nm",
      "Freios Brembo",
      "Modos de pilotagem configuráveis",
      "Chassi tubular de aço",
    ],
  },
  {
    id: "livewire-s2",
    marca: "LiveWire",
    modelo: "S2 Del Mar",
    ano: 2024,
    km: 500,
    cor: "Amarelo Misano",
    categoria: "Naked",
    selo: "NOVO",
    descricao:
      "Chassi em alumínio, dinâmica esportiva e configuração específica para a unidade.",
    precoValor: 145000,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-07-02",
    imagem: imgPhoto2,
    ficha: {
      motor: "Motor elétrico · 84 cv",
      velocidadeMax: "180 km/h",
      bateria: "10.5 kWh",
      autonomiaKm: 176,
      recarga: "0–80% em 78 min",
    },
    bateriaKwh: 10.5,
    destaques: [
      "Chassi monocoque em alumínio",
      "Painel TFT circular",
      "Modos de condução",
      "Suspensão Showa",
    ],
  },
  {
    id: "niu-rqi",
    marca: "NIU",
    modelo: "RQi GT",
    ano: 2023,
    km: 3400,
    cor: "Cinza Titânio",
    categoria: "Urbana",
    selo: null,
    descricao:
      "Urbana premium com bateria removível dupla. Acabamento em couro e laudo independente.",
    precoValor: 62000,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-05-30",
    imagem: IMG("photo-1449426468159-d96dbf395be7"),
    ficha: {
      motor: "Motor no cubo · 30 cv",
      velocidadeMax: "100 km/h",
      bateria: "5.6 kWh (dupla)",
      autonomiaKm: 130,
      recarga: "0–100% em 3h30 (removível)",
    },
    bateriaKwh: 5.6,
    destaques: [
      "Bateria removível dupla",
      "Acabamento em couro",
      "Conectividade via app",
      "Freios CBS",
    ],
  },
  {
    id: "supersoco-tcmax",
    marca: "Super Soco",
    modelo: "TC Max",
    ano: 2024,
    km: 900,
    cor: "Verde Racing",
    categoria: "Naked",
    selo: "RESERVADO",
    descricao:
      "Naked elétrica de 92 Nm. Painel digital e detalhes em alumínio escovado.",
    precoValor: null,
    disponivel: false,
    status: "Publicado",
    cadastro: "2026-06-12",
    imagem: IMG("photo-1547549082-6bc09f2049ae"),
    ficha: {
      motor: "Motor Bosch · 5 kW",
      velocidadeMax: "95 km/h",
      bateria: "3.2 kWh",
      autonomiaKm: 110,
      recarga: "0–100% em 4h",
      torque: "92 Nm",
    },
    bateriaKwh: 3.2,
    destaques: [
      "Torque de 92 Nm",
      "Painel digital",
      "Detalhes em alumínio escovado",
      "Freios a disco CBS",
    ],
  },
  {
    id: "voltz-evs",
    marca: "Voltz",
    modelo: "EVS 350",
    ano: 2023,
    km: 4800,
    cor: "Azul Elétrico",
    categoria: "Urbana",
    selo: null,
    descricao:
      "Elétrica nacional com bateria de lítio removível, presença para qualquer agenda urbana.",
    precoValor: 38500,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-05-18",
    imagem: IMG("photo-1609630875171-b1321377ee65"),
    ficha: {
      motor: "Motor no cubo · 4 kW",
      velocidadeMax: "90 km/h",
      bateria: "3.4 kWh",
      autonomiaKm: 90,
      recarga: "0–100% em 5h (removível)",
    },
    bateriaKwh: 3.4,
    destaques: [
      "Bateria de lítio removível",
      "Nacional com rede de assistência",
      "Painel LCD",
      "Modo eco",
    ],
  },
  {
    id: "bmw-ce04",
    marca: "BMW Motorrad",
    modelo: "CE 04",
    ano: 2024,
    km: 2800,
    cor: "Cinza Storm",
    categoria: "Scooter",
    selo: "NOVO",
    descricao:
      "Scooter elétrica de design radical, integração digital total e conforto urbano premium.",
    precoValor: 98000,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-07-05",
    imagem: imgScooterCity,
    ficha: {
      motor: "Motor elétrico · 42 cv",
      velocidadeMax: "120 km/h",
      bateria: "8.9 kWh",
      autonomiaKm: 130,
      recarga: "0–80% em 65 min",
    },
    bateriaKwh: 8.9,
    destaques: [
      "Tela TFT de 10,25\"",
      "Design monocoque radical",
      "Modos de condução",
      "Conectividade integrada",
    ],
  },
  {
    id: "surron-lightbee",
    marca: "Sur-Ron",
    modelo: "Light Bee X",
    ano: 2023,
    km: 1200,
    cor: "Preto Fosco",
    categoria: "Off-road",
    selo: null,
    descricao:
      "Off-road leve e ágil, com motor de resposta imediata e chassi de alumínio aeronáutico.",
    precoValor: 32000,
    disponivel: true,
    status: "Publicado",
    cadastro: "2026-06-25",
    imagem: imgEbikeBlack,
    ficha: {
      motor: "Motor central · 7.5 kW pico",
      velocidadeMax: "75 km/h",
      bateria: "2.6 kWh",
      autonomiaKm: 60,
      recarga: "0–100% em 3h",
    },
    bateriaKwh: 2.6,
    destaques: [
      "Chassi de alumínio aeronáutico",
      "Suspensão de longo curso",
      "Peso reduzido (~50 kg)",
      "Motor de resposta imediata",
    ],
  },
  {
    id: "kymco-f9",
    marca: "Kymco",
    modelo: "F9",
    ano: 2024,
    km: 1900,
    cor: "Branco Ártico",
    categoria: "Adventure/Touring",
    selo: null,
    descricao:
      "Touring elétrica de longa autonomia, postura confortável e tecnologia de recarga otimizada.",
    precoValor: 118000,
    disponivel: true,
    status: "Pausado",
    cadastro: "2026-06-08",
    imagem: IMG("photo-1580310614729-ccd69652491d"),
    ficha: {
      motor: "Motor elétrico · 40 cv",
      velocidadeMax: "150 km/h",
      bateria: "12.3 kWh",
      autonomiaKm: 200,
      recarga: "0–80% em 55 min",
    },
    bateriaKwh: 12.3,
    destaques: [
      "Autonomia de 200 km",
      "Postura de touring",
      "Baús integrados",
      "Recarga rápida",
    ],
  },
];

export const CATEGORIAS: Categoria[] = [
  "Esportiva",
  "Naked",
  "Urbana",
  "Adventure/Touring",
  "Scooter",
  "Off-road",
];

export const MARCAS = [
  "Zero",
  "Energica",
  "LiveWire",
  "NIU",
  "Super Soco",
  "Voltz",
  "BMW Motorrad",
  "Sur-Ron",
  "Kymco",
];

export const MARCAS_CARROSSEL = [
  "Zero Motorcycles",
  "Energica",
  "Super Soco",
  "NIU",
  "Voltz",
  "LiveWire",
];
