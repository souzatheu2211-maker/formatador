-- Executar no Editor SQL do seu painel Supabase

-- 1. Tabela de Perfis de Usuários (Profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  nickname TEXT NOT NULL DEFAULT 'Estudante',
  email TEXT NOT NULL,
  avatar_url TEXT DEFAULT '',
  is_admin BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Permissões totais para profiles (select, insert, update, delete)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Acesso total aos perfis" ON public.profiles;
CREATE POLICY "Acesso total aos perfis"
  ON public.profiles FOR ALL
  USING (true)
  WITH CHECK (true);

-- Trigger automático para criar perfil no cadastro e tornar theu@app.com admin
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, nickname, is_admin)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'nickname', split_part(new.email, '@', 1)),
    CASE WHEN LOWER(new.email) = 'theu@app.com' THEN TRUE ELSE FALSE END
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    is_admin = CASE WHEN LOWER(EXCLUDED.email) = 'theu@app.com' THEN TRUE ELSE profiles.is_admin END,
    nickname = COALESCE(EXCLUDED.nickname, profiles.nickname);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Garantir que se theu@app.com já existir no banco, vire Admin
UPDATE public.profiles SET is_admin = TRUE WHERE LOWER(email) = 'theu@app.com';


-- 2. Tabela de Modelos Customizados criados pelo ADM (Custom Templates)
CREATE TABLE IF NOT EXISTS public.custom_templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  institution_name TEXT NOT NULL,
  institution_course TEXT NOT NULL,
  institution_city TEXT DEFAULT 'Salvador',
  institution_state TEXT DEFAULT 'BA',
  logo_url TEXT DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Outras Instituições',
  academic_title TEXT NOT NULL DEFAULT 'TÍTULO DO TRABALHO ACADÊMICO',
  academic_subtitle TEXT DEFAULT '',
  work_type TEXT DEFAULT 'Trabalho acadêmico',
  year TEXT DEFAULT '2026',
  sections JSONB DEFAULT '[]'::jsonb,
  references JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.custom_templates ENABLE ROW LEVEL SECURITY;

-- Qualquer pessoa pode consultar modelos
DROP POLICY IF EXISTS "Permitir leitura dos modelos para todos" ON public.custom_templates;
CREATE POLICY "Permitir leitura dos modelos para todos"
  ON public.custom_templates FOR SELECT
  USING (true);

-- Permissão para inserir, atualizar e deletar modelos
DROP POLICY IF EXISTS "Permitir escrita de modelos para todos" ON public.custom_templates;
CREATE POLICY "Permitir escrita de modelos para todos"
  ON public.custom_templates FOR ALL
  USING (true)
  WITH CHECK (true);


-- 3. Tabela de Trabalhos Acadêmicos dos Usuários (Abnt Projects)
CREATE TABLE IF NOT EXISTS public.abnt_projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'Novo Trabalho Acadêmico',
  institution_name TEXT DEFAULT 'FACULDADE SANTÍSSIMO SACRAMENTO',
  institution_course TEXT DEFAULT 'CURSO DE BACHARELADO EM ENFERMAGEM',
  institution_city TEXT DEFAULT 'ALAGOINHAS',
  institution_state TEXT DEFAULT 'BA',
  logo_url TEXT DEFAULT '/logo_fsss.png',
  academic_title TEXT DEFAULT 'TÍTULO DO TRABALHO ACADÊMICO',
  academic_subtitle TEXT DEFAULT '',
  academic_work_type TEXT DEFAULT 'Trabalho acadêmico',
  academic_discipline TEXT DEFAULT '',
  academic_advisor TEXT DEFAULT '',
  academic_year TEXT DEFAULT '2026',
  nature_text TEXT DEFAULT 'Trabalho acadêmico apresentado como requisito parcial para obtenção de nota na disciplina.',
  students JSONB DEFAULT '[{"id": "st-1", "name": "Nome do Aluno"}]'::jsonb,
  sections JSONB DEFAULT '[]'::jsonb,
  references JSONB DEFAULT '[]'::jsonb,
  settings JSONB DEFAULT '{"fontFamily": "Times New Roman", "fontSizePt": 12, "lineSpacing": "1.5", "marginTopCm": 3, "marginLeftCm": 3, "marginBottomCm": 2, "marginRightCm": 2, "firstLineIndentCm": 1.25}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.abnt_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Acesso total aos projetos" ON public.abnt_projects;
CREATE POLICY "Acesso total aos projetos"
  ON public.abnt_projects FOR ALL
  USING (true)
  WITH CHECK (true);