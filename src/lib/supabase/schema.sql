-- Tabela para guardar sugestões e feedbacks dos alunos para o criador do app
create table if not exists public.suggestions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete set null,
  user_name text not null,
  user_email text not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar RLS na tabela de sugestões
alter table public.suggestions enable row level security;

-- Permitir que qualquer usuário autenticado ou anônimo envie sugestão
create policy "Qualquer um pode enviar sugestao" on public.suggestions
  for insert with check (true);

-- Permitir leitura de sugestões
create policy "Leitura de sugestoes" on public.suggestions
  for select using (true);

-- Permitir exclusão de sugestões
create policy "Exclusao de sugestoes" on public.suggestions
  for delete using (true);