-- =======================================================
-- 1. TABELA DE PERFIS DOS USUÁRIOS (Foto de perfil e apelido)
-- =======================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  nickname TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security) na tabela profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Remover políticas antigas se existirem para evitar conflitos
DROP POLICY IF EXISTS "Permitir leitura para todos autenticados" ON public.profiles;
DROP POLICY IF EXISTS "Permitir usuario atualizar/inserir seu proprio perfil" ON public.profiles;

-- Políticas de segurança para profiles
CREATE POLICY "Permitir leitura para todos autenticados" 
  ON public.profiles FOR SELECT 
  TO authenticated 
  USING (true);

CREATE POLICY "Permitir usuario atualizar/inserir seu proprio perfil" 
  ON public.profiles FOR ALL 
  TO authenticated 
  USING (auth.uid() = id) 
  WITH CHECK (auth.uid() = id);

-- =======================================================
-- 2. TABELA DE MODELOS PERSONALIZADOS DE OUTRAS INSTITUIÇÕES (ADM)
-- =======================================================
CREATE TABLE IF NOT EXISTS public.custom_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_name TEXT NOT NULL,
  institution_course TEXT NOT NULL,
  institution_city TEXT DEFAULT 'Salvador',
  institution_state TEXT DEFAULT 'BA',
  logo_url TEXT,
  category TEXT DEFAULT 'Outras Instituições',
  academic_title TEXT,
  academic_subtitle TEXT,
  work_type TEXT DEFAULT 'Trabalho acadêmico',
  year TEXT DEFAULT '2026',
  sections JSONB DEFAULT '[]'::jsonb,
  reference_items JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS na tabela custom_templates
ALTER TABLE public.custom_templates ENABLE ROW LEVEL SECURITY;

-- Remover políticas antigas se existirem para evitar conflitos
DROP POLICY IF EXISTS "Permitir leitura de modelos para todos os usuarios" ON public.custom_templates;
DROP POLICY IF EXISTS "Permitir insercao e delecao de modelos para usuarios autenticados" ON public.custom_templates;

-- Políticas de segurança para custom_templates
CREATE POLICY "Permitir leitura de modelos para todos os usuarios" 
  ON public.custom_templates FOR SELECT 
  TO public 
  USING (true);

CREATE POLICY "Permitir insercao e delecao de modelos para usuarios autenticados" 
  ON public.custom_templates FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);