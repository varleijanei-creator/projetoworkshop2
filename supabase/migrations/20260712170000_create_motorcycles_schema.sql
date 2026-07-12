-- SELECTMOTO: schema principal

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TABLE public.motorcycles (
  id TEXT PRIMARY KEY,
  marca TEXT NOT NULL,
  modelo TEXT NOT NULL,
  ano INTEGER NOT NULL CHECK (ano >= 1900 AND ano <= 2100),
  km INTEGER NOT NULL DEFAULT 0 CHECK (km >= 0),
  cor TEXT NOT NULL,
  categoria TEXT NOT NULL CHECK (
    categoria IN (
      'Esportiva',
      'Naked',
      'Urbana',
      'Adventure/Touring',
      'Scooter',
      'Off-road'
    )
  ),
  selo TEXT CHECK (
    selo IS NULL OR selo IN (
      'RARO',
      'ÚLTIMA UNIDADE',
      'NOVO',
      'RESERVADO',
      'EDIÇÃO LIMITADA'
    )
  ),
  descricao TEXT NOT NULL,
  preco_valor NUMERIC(12, 2),
  disponivel BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'Rascunho' CHECK (
    status IN ('Publicado', 'Pausado', 'Rascunho')
  ),
  cadastro DATE NOT NULL DEFAULT CURRENT_DATE,
  imagem_url TEXT NOT NULL,
  ficha_motor TEXT NOT NULL,
  ficha_velocidade_max TEXT NOT NULL,
  ficha_bateria TEXT NOT NULL,
  ficha_autonomia_km INTEGER NOT NULL CHECK (ficha_autonomia_km >= 0),
  ficha_recarga TEXT NOT NULL,
  ficha_torque TEXT,
  bateria_kwh NUMERIC(6, 2) NOT NULL CHECK (bateria_kwh >= 0),
  destaques TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_by UUID REFERENCES auth.users (id) ON DELETE SET NULL
);

CREATE INDEX idx_motorcycles_status ON public.motorcycles (status);
CREATE INDEX idx_motorcycles_categoria ON public.motorcycles (categoria);
CREATE INDEX idx_motorcycles_marca ON public.motorcycles (marca);
CREATE INDEX idx_motorcycles_cadastro ON public.motorcycles (cadastro DESC);
CREATE INDEX idx_motorcycles_publicados ON public.motorcycles (status, disponivel)
  WHERE status = 'Publicado';

CREATE TRIGGER motorcycles_updated_at
  BEFORE UPDATE ON public.motorcycles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TABLE public.dealer_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER dealer_profiles_updated_at
  BEFORE UPDATE ON public.dealer_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
