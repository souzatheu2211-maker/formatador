-- Executar no Editor SQL do seu painel Supabase

-- 1. Tabela de Trabalhos Acadêmicos (Projects)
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
  settings JSONB DEFAULT '{"fontFamily": "Times New Roman", "fontSizePt": 12, "lineSpacing": "1.5", "marginTopCm": 3, "marginLeftCm": 3, "marginBottomCm": 2, "marginRightCm": 2, "firstLineIndentCm": 1.25}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabela de Seções / Tópicos dos Trabalhos
CREATE TABLE IF NOT EXISTS public.abnt_sections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.abnt_projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  level INT NOT NULL DEFAULT 1,
  type TEXT NOT NULL DEFAULT 'secao',
  section_order INT NOT NULL DEFAULT 1,
  content TEXT DEFAULT '',
  numbering TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Tabela de Referências Bibliográficas
CREATE TABLE IF NOT EXISTS public.abnt_references (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.abnt_projects(id) ON DELETE CASCADE,
  reference_type TEXT NOT NULL DEFAULT 'livro',
  author TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  edition TEXT DEFAULT '',
  city TEXT DEFAULT '',
  publisher TEXT DEFAULT '',
  reference_year TEXT DEFAULT '',
  url TEXT DEFAULT '',
  access_date TEXT DEFAULT '',
  journal TEXT DEFAULT '',
  volume TEXT DEFAULT '',
  number_issue TEXT DEFAULT '',
  pages TEXT DEFAULT '',
  manual_reference TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.abnt_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.abnt_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.abnt_references ENABLE ROW LEVEL SECURITY;

-- Políticas para que cada aluno veja apenas seus próprios trabalhos
CREATE POLICY "Alunos gerenciam seus próprios trabalhos"
  ON public.abnt_projects FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Alunos gerenciam seções dos seus trabalhos"
  ON public.abnt_sections FOR ALL
  USING (EXISTS (SELECT 1 FROM public.abnt_projects WHERE id = abnt_sections.project_id AND user_id = auth.uid()));

CREATE POLICY "Alunos gerenciam referências dos seus trabalhos"
  ON public.abnt_references FOR ALL
  USING (EXISTS (SELECT 1 FROM public.abnt_projects WHERE id = abnt_references.project_id AND user_id = auth.uid()));