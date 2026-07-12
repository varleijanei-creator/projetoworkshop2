/**
 * Upload das imagens das motos para o bucket Supabase `moto-images`
 * e atualização das URLs no banco.
 *
 * Uso: node scripts/upload-moto-images.mjs
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const IMPORTS = join(ROOT, "src", "imports");

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;

const DEALER_EMAIL = process.env.DEALER_EMAIL ?? "admin@selectmoto.com.br";
const DEALER_PASSWORD = process.env.DEALER_PASSWORD;
const BUCKET = "moto-images";

const MIME = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jpe": "image/jpeg",
  ".webp": "image/webp",
};

/** @type {{ id: string; local?: string; remote?: string; storageName: string }[]} */
const MOTOS = [
  { id: "zero-srs", local: "image-1.png", storageName: "zero-srs.png" },
  { id: "energica-ego", local: "images.jpe", storageName: "energica-ego.jpe" },
  { id: "livewire-s2", local: "images__1_.jpe", storageName: "livewire-s2.jpe" },
  { id: "bmw-ce04", local: "cw_470.png", storageName: "bmw-ce04.png" },
  { id: "surron-lightbee", local: "image.png", storageName: "surron-lightbee.png" },
  {
    id: "niu-rqi",
    local: "image_2.png",
    storageName: "niu-rqi.png",
  },
  {
    id: "supersoco-tcmax",
    local: "image_3.png",
    storageName: "supersoco-tcmax.png",
  },
  {
    id: "voltz-evs",
    local: "image_4.png",
    storageName: "voltz-evs.png",
  },
  {
    id: "kymco-f9",
    local: "image_7.png",
    storageName: "kymco-f9.png",
  },
];

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

function publicUrl(path) {
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
}

async function loadBuffer(moto) {
  if (moto.local) {
    const filePath = join(IMPORTS, moto.local);
    if (!existsSync(filePath)) throw new Error(`Arquivo não encontrado: ${filePath}`);
    return readFileSync(filePath);
  }
  const res = await fetch(moto.remote);
  if (!res.ok) throw new Error(`Falha ao baixar ${moto.remote}: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error("Defina VITE_SUPABASE_URL e VITE_SUPABASE_*_KEY no .env");
  }
  if (!DEALER_PASSWORD) {
    throw new Error("Defina DEALER_PASSWORD no .env para executar o upload");
  }

  console.log("→ Autenticando lojista…");
  const { error: authError } = await supabase.auth.signInWithPassword({
    email: DEALER_EMAIL,
    password: DEALER_PASSWORD,
  });
  if (authError) throw new Error(`Auth falhou: ${authError.message}`);

  const updates = [];

  for (const moto of MOTOS) {
    console.log(`→ Enviando ${moto.storageName} (${moto.id})…`);
    const buffer = await loadBuffer(moto);
    const ext = moto.storageName.slice(moto.storageName.lastIndexOf("."));
    const contentType = MIME[ext] ?? "application/octet-stream";

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(moto.storageName, buffer, {
        contentType,
        upsert: true,
        cacheControl: "3600",
      });

    if (uploadError) throw new Error(`Upload ${moto.id}: ${uploadError.message}`);

    const url = publicUrl(moto.storageName);
    updates.push({ id: moto.id, url });
    console.log(`  ✓ ${url}`);
  }

  console.log("→ Atualizando URLs no banco…");
  for (const { id, url } of updates) {
    const { error } = await supabase
      .from("motorcycles")
      .update({ imagem_url: url })
      .eq("id", id);
    if (error) throw new Error(`DB update ${id}: ${error.message}`);
  }

  const { data: files, error: listError } = await supabase.storage.from(BUCKET).list("", {
    limit: 100,
  });
  if (listError) throw new Error(`Listagem: ${listError.message}`);

  console.log(`\n✅ Concluído — ${files.length} arquivo(s) no bucket '${BUCKET}'`);
  files.forEach((f) => console.log(`   · ${f.name}`));
}

main().catch((err) => {
  console.error("❌", err.message);
  process.exit(1);
});
