# Configuração de ambiente — SELECTMOTO

Este guia explica como gerenciar variáveis de ambiente e chaves do Supabase com segurança em desenvolvimento, Git e produção.

## Arquivos de ambiente

| Arquivo | Commitar no Git? | Descrição |
|---------|------------------|-----------|
| `.env` | **Não** | Chaves reais do seu ambiente local. Já criado e preenchido. |
| `.env.example` | **Sim** | Template sem segredos. Serve de referência para o time. |
| `.gitignore` | **Sim** | Garante que `.env` e outros segredos nunca subam ao repositório. |

## Variáveis configuradas

O projeto usa [Vite](https://vite.dev/guide/env-and-mode.html). Apenas variáveis com prefixo `VITE_` ficam disponíveis no frontend via `import.meta.env`.

| Variável | Uso | Segurança |
|----------|-----|-----------|
| `VITE_SUPABASE_URL` | URL da API do Supabase | Pública — pode ir no frontend |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública moderna (recomendada) | Pública — protegida por RLS no banco |
| `VITE_SUPABASE_ANON_KEY` | Chave anon legada (compatibilidade) | Pública — protegida por RLS no banco |
| `SUPABASE_PROJECT_REF` | ID de referência do projeto | Apenas local/CLI — não exposta ao browser |

### Chave que NUNCA deve ir no frontend

| Variável | Onde usar |
|----------|-----------|
| `SUPABASE_SERVICE_ROLE_KEY` | Apenas em backend, Edge Functions ou scripts server-side |

A `service_role` ignora Row Level Security (RLS). **Nunca** coloque essa chave em `.env` com prefixo `VITE_` nem no código do React.

## Projeto Supabase conectado

| Campo | Valor |
|-------|-------|
| Project URL | `https://tnexlqmkowjdtlqqbxuh.supabase.co` |
| Project Ref | `tnexlqmkowjdtlqqbxuh` |
| Publishable Key | `sb_publishable_...` (em `.env`) |
| Anon Key (legacy) | JWT em `.env` |

As chaves foram obtidas via MCP Supabase e já estão no seu `.env` local.

## Setup local (primeira vez)

```bash
# 1. Instalar dependências
npm install

# 2. Se ainda não tiver .env, copie o template
copy .env.example .env   # Windows
# cp .env.example .env   # macOS/Linux

# 3. Subir o servidor de desenvolvimento
npm run dev
```

## Uso no código (quando integrar o Supabase)

```typescript
// src/lib/supabase.ts (exemplo futuro)
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Variáveis VITE_SUPABASE_* não configuradas. Verifique o arquivo .env')
}

export const supabase = createClient(supabaseUrl, supabaseKey)
```

## Checklist antes do commit

- [ ] `.env` está listado no `.gitignore`
- [ ] `.env.example` está atualizado (sem chaves reais)
- [ ] Nenhum arquivo `.env` aparece em `git status`
- [ ] Nenhuma `service_role` key no repositório
- [ ] Variáveis de produção configuradas no painel do deploy (Vercel, etc.)

```bash
# Verificar se .env está ignorado
git check-ignore -v .env

# Confirmar que .env não será commitado
git status
```

## Produção (Vercel)

Configure as mesmas variáveis `VITE_*` no painel do Vercel:

1. Acesse o projeto → **Settings** → **Environment Variables**
2. Adicione:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY` (ou `VITE_SUPABASE_ANON_KEY`)
3. Marque os ambientes: **Production**, **Preview** e **Development**
4. Faça um novo deploy após salvar

> As chaves públicas do Supabase são seguras no frontend desde que o **RLS esteja ativo** em todas as tabelas sensíveis.

## Onde encontrar as chaves no Supabase

1. Acesse [supabase.com/dashboard](https://supabase.com/dashboard)
2. Selecione o projeto **tnexlqmkowjdtlqqbxuh**
3. Vá em **Settings** → **API**
4. Copie **Project URL**, **Publishable key** e/ou **anon public**

## Rotação de chaves

Se uma chave for exposta acidentalmente:

1. No Supabase Dashboard → **Settings** → **API**, gere uma nova chave
2. Atualize o `.env` local
3. Atualize as variáveis no Vercel (ou outro host)
4. Revogue a chave antiga no Supabase

## Suporte

- [Supabase — Environment Variables](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs)
- [Vite — Env Variables](https://vite.dev/guide/env-and-mode.html)
- [Vercel — Environment Variables](https://vercel.com/docs/projects/environment-variables)
