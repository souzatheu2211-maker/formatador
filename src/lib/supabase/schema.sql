-- Executar no Editor SQL do seu painel Supabase

-- 1. Tabela de Perfis de Usuários (Profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  nickname TEXT NOT NULL DEFAULT 'Estudante',
  email TEXT NOT NULL,
  avatar_url TEXT DEFAULT '',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Permissões totais para profiles (select, insert, update, delete)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Acesso total aos perfis" ON public.profiles;
CREATE POLICY "Acesso total aos perfis"
  ON public.profiles FOR ALL
  USING (true)
  WITH CHECK (true);

-- Trigger automático para criar perfil no cadastro
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, nickname)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'nickname', split_part(new.email, '@', 1))
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    nickname = COALESCE(EXCLUDED.nickname, profiles.nickname);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Tabela de Trabalhos Acadêmicos (Projects)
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