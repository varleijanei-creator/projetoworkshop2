# Banco de dados — SELECTMOTO

Documentação do schema Supabase, políticas de segurança (RLS), storage e credenciais do painel.

**Projeto:** `tnexlqmkowjdtlqqbxuh`  
**URL:** `https://tnexlqmkowjdtlqqbxuh.supabase.co`

---

## Tabelas

### `public.motorcycles`

Armazena o acervo de motos elétricas curadas. Espelha o tipo `Motorcycle` do frontend (`src/app/data/motorcycles.ts`).

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | `text` PK | Slug único (ex.: `zero-srs`) |
| `marca` | `text` | Fabricante |
| `modelo` | `text` | Modelo |
| `ano` | `integer` | Ano do veículo |
| `km` | `integer` | Quilometragem |
| `cor` | `text` | Cor |
| `categoria` | `text` | Esportiva, Naked, Urbana, etc. |
| `selo` | `text` | RARO, NOVO, RESERVADO… ou `null` |
| `descricao` | `text` | Texto editorial |
| `preco_valor` | `numeric` | `null` = "Sob consulta" |
| `disponivel` | `boolean` | Disponível para visita |
| `status` | `text` | Publicado, Pausado, Rascunho |
| `cadastro` | `date` | Data de cadastro |
| `imagem_url` | `text` | URL pública da foto |
| `ficha_*` | vários | Ficha técnica (motor, bateria, autonomia…) |
| `bateria_kwh` | `numeric` | Capacidade numérica para filtros |
| `destaques` | `text[]` | Lista de destaques |
| `created_by` | `uuid` | Referência ao lojista (opcional) |

**Registros iniciais:** 9 motos (dados mock convertidos em registros reais).

### `public.dealer_profiles`

Perfil do lojista vinculado ao `auth.users`.

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | `uuid` PK | Mesmo ID do usuário Auth |
| `email` | `text` | E-mail de login |
| `full_name` | `text` | Nome exibido |

---

## Row Level Security (RLS)

### `motorcycles`

| Policy | Papel | Operação | Regra |
|--------|-------|----------|-------|
| `catalog_public_read` | `anon` | SELECT | `status <> 'Rascunho'` |
| `dealers_read_all` | `authenticated` | SELECT | Todas as motos |
| `dealers_insert` | `authenticated` | INSERT | Livre |
| `dealers_update` | `authenticated` | UPDATE | Livre |
| `dealers_delete` | `authenticated` | DELETE | Livre |

**Comportamento:**
- Visitantes anônimos veem o catálogo (Publicado + Pausado), sem rascunhos.
- Lojistas logados gerenciam o acervo completo.

### `dealer_profiles`

| Policy | Papel | Operação | Regra |
|--------|-------|----------|-------|
| `dealers_read_own_profile` | `authenticated` | SELECT | Próprio perfil |
| `dealers_update_own_profile` | `authenticated` | UPDATE | Próprio perfil |

---

## Storage

### Bucket `moto-images`

| Config | Valor |
|--------|-------|
| Público | Sim (leitura) |
| Limite por arquivo | 10 MB |
| Tipos aceitos | jpeg, jpg, png, webp, gif |

**URL pública de exemplo:**

```
https://tnexlqmkowjdtlqqbxuh.supabase.co/storage/v1/object/public/moto-images/{arquivo}
```

| Policy | Papel | Operação |
|--------|-------|----------|
| `moto_images_public_read` | `public` | SELECT |
| `moto_images_dealer_upload` | `authenticated` | INSERT |
| `moto_images_dealer_update` | `authenticated` | UPDATE |
| `moto_images_dealer_delete` | `authenticated` | DELETE |

---

## Autenticação do painel

Usuário lojista criado no Supabase Auth:

| Campo | Valor |
|-------|-------|
| E-mail | `admin@selectmoto.com.br` |
| Senha | *(definida na configuração inicial — não commitar)* |
| Role (app_metadata) | `dealer` |
| E-mail confirmado | Sim |

> A senha foi configurada diretamente no Supabase. Para alterá-la, use o Dashboard → Authentication → Users ou a tela de login após integrar o Supabase Auth no frontend.

---

## Migrations

Arquivos em `supabase/migrations/`:

1. `20260712170000_create_motorcycles_schema.sql` — tabelas e índices
2. `20260712170100_create_rls_and_storage.sql` — RLS + bucket
3. `20260712170200_seed_motorcycles.sql` — 9 motos do mock
4. `20260712170300_create_dealer_admin_user.sql` — usuário lojista

As migrations já foram aplicadas no projeto remoto via MCP.

---

## Mapeamento mock → banco

Os dados em `src/app/data/motorcycles.ts` **permanecem no código** como referência/fallback. No banco, cada moto mock foi inserida com o mesmo `id`, textos e valores.

| Campo mock | Coluna DB |
|------------|-----------|
| `imagem` | `imagem_url` |
| `precoValor` | `preco_valor` |
| `ficha.motor` | `ficha_motor` |
| `ficha.velocidadeMax` | `ficha_velocidade_max` |
| `ficha.bateria` | `ficha_bateria` |
| `ficha.autonomiaKm` | `ficha_autonomia_km` |
| `ficha.recarga` | `ficha_recarga` |
| `ficha.torque` | `ficha_torque` |
| `bateriaKwh` | `bateria_kwh` |

Imagens locais do mock foram convertidas para URLs públicas (Unsplash) no seed. Ao integrar upload, substitua por arquivos no bucket `moto-images`.

---

## Próximo passo (frontend)

Integração concluída:

- `@supabase/supabase-js` instalado
- `src/lib/supabase.ts` — client configurado
- `src/app/context/AuthContext.tsx` — sessão e login
- `src/app/services/motorcycles.service.ts` — CRUD + mapeamento DB ↔ app
- `src/app/hooks/useMotorcycles.ts` — fetch com fallback para mock
- `AdminLoginPage` — `signInWithPassword` real
- `/painel` — protegido por `ProtectedRoute`
- Home, Catálogo e Painel — dados do Supabase (fallback mock se offline)

### Credenciais de teste

| Campo | Valor |
|-------|-------|
| URL login | `/admin` |
| E-mail | `admin@selectmoto.com.br` |
| Senha | `SelectMoto2026!` |

Veja também: [ENVIRONMENT.md](./ENVIRONMENT.md)
