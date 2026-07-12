import { supabase } from "@/lib/supabase";
import { MOTORCYCLES, type Motorcycle, type Status } from "../data/motorcycles";

export interface MotorcycleRow {
  id: string;
  marca: string;
  modelo: string;
  ano: number;
  km: number;
  cor: string;
  categoria: string;
  selo: string | null;
  descricao: string;
  preco_valor: number | null;
  disponivel: boolean;
  status: Status;
  cadastro: string;
  imagem_url: string;
  ficha_motor: string;
  ficha_velocidade_max: string;
  ficha_bateria: string;
  ficha_autonomia_km: number;
  ficha_recarga: string;
  ficha_torque: string | null;
  bateria_kwh: number;
  destaques: string[];
}

const SELECT_FIELDS =
  "id,marca,modelo,ano,km,cor,categoria,selo,descricao,preco_valor,disponivel,status,cadastro,imagem_url,ficha_motor,ficha_velocidade_max,ficha_bateria,ficha_autonomia_km,ficha_recarga,ficha_torque,bateria_kwh,destaques";

export function rowToMotorcycle(row: MotorcycleRow): Motorcycle {
  return {
    id: row.id,
    marca: row.marca,
    modelo: row.modelo,
    ano: row.ano,
    km: row.km,
    cor: row.cor,
    categoria: row.categoria as Motorcycle["categoria"],
    selo: row.selo as Motorcycle["selo"],
    descricao: row.descricao,
    precoValor: row.preco_valor,
    disponivel: row.disponivel,
    status: row.status,
    cadastro: row.cadastro,
    imagem: row.imagem_url,
    ficha: {
      motor: row.ficha_motor,
      velocidadeMax: row.ficha_velocidade_max,
      bateria: row.ficha_bateria,
      autonomiaKm: row.ficha_autonomia_km,
      recarga: row.ficha_recarga,
      torque: row.ficha_torque ?? undefined,
    },
    bateriaKwh: Number(row.bateria_kwh),
    destaques: row.destaques ?? [],
  };
}

export function motorcycleToRow(moto: Motorcycle): MotorcycleRow {
  return {
    id: moto.id,
    marca: moto.marca,
    modelo: moto.modelo,
    ano: moto.ano,
    km: moto.km,
    cor: moto.cor,
    categoria: moto.categoria,
    selo: moto.selo,
    descricao: moto.descricao,
    preco_valor: moto.precoValor,
    disponivel: moto.disponivel,
    status: moto.status,
    cadastro: moto.cadastro,
    imagem_url: moto.imagem,
    ficha_motor: moto.ficha.motor,
    ficha_velocidade_max: moto.ficha.velocidadeMax,
    ficha_bateria: moto.ficha.bateria,
    ficha_autonomia_km: moto.ficha.autonomiaKm,
    ficha_recarga: moto.ficha.recarga,
    ficha_torque: moto.ficha.torque ?? null,
    bateria_kwh: moto.bateriaKwh,
    destaques: moto.destaques,
  };
}

function sortByCadastroDesc(motos: Motorcycle[]): Motorcycle[] {
  return [...motos].sort(
    (a, b) => new Date(b.cadastro).getTime() - new Date(a.cadastro).getTime(),
  );
}

export async function fetchCatalogMotorcycles(): Promise<Motorcycle[]> {
  const { data, error } = await supabase
    .from("motorcycles")
    .select(SELECT_FIELDS)
    .neq("status", "Rascunho")
    .order("cadastro", { ascending: false });

  if (error) throw error;
  return sortByCadastroDesc((data as MotorcycleRow[]).map(rowToMotorcycle));
}

export async function fetchPublishedMotorcycles(): Promise<Motorcycle[]> {
  const { data, error } = await supabase
    .from("motorcycles")
    .select(SELECT_FIELDS)
    .eq("status", "Publicado")
    .order("cadastro", { ascending: false });

  if (error) throw error;
  return sortByCadastroDesc((data as MotorcycleRow[]).map(rowToMotorcycle));
}

export async function fetchAllMotorcycles(): Promise<Motorcycle[]> {
  const { data, error } = await supabase
    .from("motorcycles")
    .select(SELECT_FIELDS)
    .order("cadastro", { ascending: false });

  if (error) throw error;
  return sortByCadastroDesc((data as MotorcycleRow[]).map(rowToMotorcycle));
}

export async function upsertMotorcycle(moto: Motorcycle): Promise<Motorcycle> {
  const row = motorcycleToRow(moto);
  const { data, error } = await supabase
    .from("motorcycles")
    .upsert(row)
    .select(SELECT_FIELDS)
    .single();

  if (error) throw error;
  return rowToMotorcycle(data as MotorcycleRow);
}

export async function deleteMotorcycle(id: string): Promise<void> {
  const { error } = await supabase.from("motorcycles").delete().eq("id", id);
  if (error) throw error;
}

export function getMockCatalog(): Motorcycle[] {
  return MOTORCYCLES.filter((m) => m.status !== "Rascunho");
}

export function getMockPublished(): Motorcycle[] {
  return MOTORCYCLES.filter((m) => m.status === "Publicado");
}

export function getMockAll(): Motorcycle[] {
  return [...MOTORCYCLES];
}
