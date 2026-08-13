import React from 'react';
import { Building2, UserPlus, Trash2, Upload, Image as ImageIcon, Calendar, FileText, UserCheck, BookOpen, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AbntProject, Student } from '@/types/abnt';
import { showSuccess } from '@/utils/toast';
import { FSSS_ENFERMAGEM_ADVISORS, FSSS_ENFERMAGEM_DISCIPLINES, buildFsssEnfermagemNatureText } from '@/lib/abnt/fsssTemplates';

interface ConfigurationFormProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
  onNext: () => void;
}

export const ConfigurationForm: React.FC<ConfigurationFormProps> = ({
  project,
  onChange,
  onNext,
}) => {
  const instNameUpper = (project.institution.name || '').toUpperCase();
  const courseUpper = (project.institution.course || '').toUpperCase();

  // Garante que os seletores e sugestões apareçam EXCLUSIVAMENTE para o curso de Enfermagem da FSSS
  const isFsss = instNameUpper.includes('SANTÍSSIMO') || instNameUpper.includes('SANTISSIMO') || instNameUpper.includes('FSSS');
  const isEnfermagem = courseUpper.includes('ENFERMAGEM');
  const isEnfermagemFsss = isFsss && isEnfermagem;

  const handleInstitutionChange = (field: string, value: string) => {
    onChange({
      ...project,
      institution: {
        ...project.institution,
        [field]: value,
      },
    });
  };

  const handleAcademicChange = (field: string, value: any) => {
    let updatedNatureText = project.settings.natureText;

    // Se for Enfermagem FSSS e alterar a disciplina, atualiza o texto de natureza automaticamente
    if (field === 'discipline' && isEnfermagemFsss) {
      updatedNatureText = buildFsssEnfermagemNatureText(value);
    }

    onChange({
      ...project,
      academic: {
        ...project.academic,
        [field]: value,
      },
      settings: {
        ...project.settings,
        natureText: updatedNatureText,
      },
    });
  };

  const handleSettingChange = (field: string, value: any) => {
    onChange({
      ...project,
      settings: {
        ...project.settings,
        [field]: value,
      },
    });
  };

  const handleAddStudent = () => {
    const newStudent = { id: 'st-' + Date.now(), name: '' };
    onChange({
      ...project,
      students: [...project.students, newStudent],
    });
  };

  const handleStudentNameChange = (id: string, name: string) => {
    onChange({
      ...project,
      students: project.students.map((st) => (st.id === id ? { ...st, name } : st)),
    });
  };

  const handleRemoveStudent = (id: string) => {
    if (project.students.length <= 1) return;
    onChange({
      ...project,
      students: project.students.filter((st) => st.id !== id),
    });
  };

  const handleSortStudentsAlphabetically = () => {
    const sorted = [...project.students].sort((a, b) => {
      if (!a.name.trim()) return 1;
      if (!b.name.trim()) return -1;
      return a.name.trim().localeCompare(b.name.trim(), 'pt-BR', { sensitivity: 'base' });
    });

    onChange({
      ...project,
      students: sorted,
    });
    showSuccess('Nomes dos alunos organizados em ordem alfabética!');
  };

  const handleNextStep = () => {
    const sortedStudents = [...project.students].sort((a, b) => {
      if (!a.name.trim()) return 1;
      if (!b.name.trim()) return -1;
      return a.name.trim().localeCompare(b.name.trim(), 'pt-BR', { sensitivity: 'base' });
    });

    onChange({
      ...project,
      students: sortedStudents,
    });

    onNext();
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        handleInstitutionChange('logoUrl', url);
        showSuccess('Logo enviada com sucesso!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveLogo = () => {
    handleInstitutionChange('logoUrl', '');
    showSuccess('Logo removida.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header text */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl text-white">
        <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
          <Building2 className="w-5 h-5 text-cyan-400" />
          1. Configuração Geral do Trabalho
        </h2>
        <p className="text-xs text-slate-200 mt-1">
          Informe a instituição, autores, disciplina, orientador e natureza do trabalho.
        </p>
      </div>

      {/* Instituição & Logo */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4 text-white">
        <h3 className="text-sm font-bold text-cyan-300 border-b border-white/10 pb-2">
          Dados da Instituição
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="inst-name" className="text-xs text-slate-200 font-semibold">Nome da Instituição</Label>
            <Input
              id="inst-name"
              placeholder="Ex: FACULDADE SANTÍSSIMO SACRAMENTO"
              value={project.institution.name}
              onChange={(e) => handleInstitutionChange('name', e.target.value)}
              className="text-xs bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inst-course" className="text-xs text-slate-200 font-semibold">Nome do Curso</Label>
            <Input
              id="inst-course"
              placeholder="Ex: CURSO DE BACHARELADO EM ENFERMAGEM"
              value={project.institution.course}
              onChange={(e) => handleInstitutionChange('course', e.target.value)}
              className="text-xs bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inst-city" className="text-xs text-slate-200 font-semibold">Cidade</Label>
            <Input
              id="inst-city"
              placeholder="Ex: ALAGOINHAS"
              value={project.institution.city}
              onChange={(e) => handleInstitutionChange('city', e.target.value)}
              className="text-xs bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inst-state" className="text-xs text-slate-200 font-semibold">Estado (UF)</Label>
            <Input
              id="inst-state"
              placeholder="Ex: BA"
              value={project.institution.state}
              onChange={(e) => handleInstitutionChange('state', e.target.value)}
              className="text-xs bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        {/* Logo Upload */}
        <div className="pt-2">
          <Label className="block mb-2 text-xs font-semibold text-slate-200">Logo da Instituição (Opcional)</Label>
          {project.institution.logoUrl ? (
            <div className="flex items-center space-x-4 p-3 border border-white/20 rounded-xl bg-black/40">
              <img
                src={project.institution.logoUrl}
                alt="Logo da Instituição"
                className="h-12 w-auto object-contain bg-white p-1 rounded-lg border border-slate-300"
              />
              <div className="space-y-1">
                <p className="text-xs text-slate-200 font-medium">Logo adicionada</p>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleRemoveLogo}
                  className="h-7 text-[11px] px-2 rounded-lg"
                >
                  <Trash2 className="w-3 h-3 mr-1" />
                  Remover
                </Button>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-white/20 rounded-xl p-4 text-center hover:border-cyan-400 transition-colors bg-black/30">
              <ImageIcon className="w-6 h-6 text-slate-400 mx-auto mb-1" />
              <label htmlFor="logo-upload" className="cursor-pointer">
                <Button variant="outline" size="sm" className="pointer-events-none text-xs h-8 px-3 rounded-lg bg-white/10 border-white/20 text-white hover:bg-white/20" asChild>
                  <span>
                    <Upload className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                    Enviar logo
                  </span>
                </Button>
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/png, image/jpeg, image/jpg, image/svg+xml"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Autores / Alunos */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div>
            <h3 className="text-sm font-bold text-cyan-300">
              Alunos / Autores
            </h3>
            <p className="text-[11px] text-slate-300">
              Conforme a norma ABNT, os nomes dos autores devem ser apresentados em ordem alfabética.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {project.students.length > 1 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleSortStudentsAlphabetically}
                className="text-xs bg-white/10 text-cyan-300 border-white/20 hover:bg-white/20 h-7 px-2.5 rounded-lg font-bold"
                title="Ordenar nomes em ordem alfabética"
              >
                <ArrowUpDown className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                A-Z
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={handleAddStudent}
              className="text-xs bg-cyan-500/20 text-cyan-300 border-cyan-400/40 hover:bg-cyan-500/30 h-7 px-2.5 rounded-lg font-bold"
            >
              <UserPlus className="w-3.5 h-3.5 mr-1" />
              + Aluno
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          {project.students.map((student, idx) => (
            <div key={student.id} className="flex items-center space-x-2">
              <span className="text-xs font-bold text-cyan-400 w-4">
                {idx + 1}.
              </span>
              <Input
                placeholder="Digite o nome completo do aluno aqui..."
                value={student.name}
                onChange={(e) => handleStudentNameChange(student.id, e.target.value)}
                onBlur={() => handleSortStudentsAlphabetically()}
                className="flex-1 text-xs h-9 bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 font-medium"
              />
              {project.students.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveStudent(student.id)}
                  className="text-slate-400 hover:text-red-400 h-8 w-8"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Dados Acadêmicos & Natureza do Trabalho */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4 text-white">
        <h3 className="text-sm font-bold text-cyan-300 border-b border-white/10 pb-2">
          Dados do Trabalho e Natureza
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="work-title" className="text-xs text-slate-200 font-semibold">Título do Trabalho</Label>
            <Input
              id="work-title"
              placeholder="Digite o título principal do trabalho em maiúsculas..."
              value={project.academic.title}
              onChange={(e) => handleAcademicChange('title', e.target.value)}
              className="font-bold uppercase text-xs h-9 bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="work-subtitle" className="text-xs text-slate-200 font-semibold">Subtítulo (se houver)</Label>
            <Input
              id="work-subtitle"
              placeholder="Digite o subtítulo do trabalho..."
              value={project.academic.subtitle || ''}
              onChange={(e) => handleAcademicChange('subtitle', e.target.value)}
              className="text-xs h-9 bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="work-type" className="text-xs text-slate-200 font-semibold">Tipo de Trabalho</Label>
            <Select
              value={project.academic.workType}
              onValueChange={(val) => handleAcademicChange('workType', val)}
            >
              <SelectTrigger id="work-type" className="text-xs h-9 bg-black/40 border-white/20 text-white">
                <SelectValue placeholder="Selecione o tipo de trabalho" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/20 text-white">
                <SelectItem value="Trabalho acadêmico">Trabalho acadêmico</SelectItem>
                <SelectItem value="Seminário">Seminário</SelectItem>
                <SelectItem value="Relatório">Relatório</SelectItem>
                <SelectItem value="Projeto">Projeto de Pesquisa</SelectItem>
                <SelectItem value="Artigo">Artigo Científico</SelectItem>
                <SelectItem value="Pesquisa">Pesquisa Acadêmica</SelectItem>
                <SelectItem value="TCC">Trabalho de Conclusão de Curso (TCC)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Disciplina */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="work-discipline" className="text-xs text-slate-200 font-semibold flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                Disciplina
              </Label>
              {isEnfermagemFsss && (
                <span className="text-[10px] text-cyan-300 font-bold">FSSS Enfermagem</span>
              )}
            </div>

            <Input
              id="work-discipline"
              list={isEnfermagemFsss ? 'fsss-disciplines-list' : undefined}
              placeholder="Digite o nome da disciplina..."
              value={project.academic.discipline}
              onChange={(e) => handleAcademicChange('discipline', e.target.value)}
              className="text-xs h-9 bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 font-medium"
            />

            {isEnfermagemFsss && (
              <>
                <datalist id="fsss-disciplines-list">
                  {FSSS_ENFERMAGEM_DISCIPLINES.map((disc) => (
                    <option key={disc} value={disc} />
                  ))}
                </datalist>

                <Select
                  onValueChange={(val) => handleAcademicChange('discipline', val)}
                >
                  <SelectTrigger className="h-7 text-[11px] bg-cyan-950/60 border-cyan-500/30 text-cyan-200 font-semibold">
                    <SelectValue placeholder="Ou escolha da lista de disciplinas de Enfermagem (FSSS)..." />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/20 text-white max-h-60">
                    {FSSS_ENFERMAGEM_DISCIPLINES.map((disc) => (
                      <SelectItem key={disc} value={disc} className="text-xs">
                        {disc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </>
            )}
          </div>

          {/* Professor / Orientador */}
          <div className="space-y-1.5 sm:col-span-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="work-advisor" className="text-xs text-slate-200 font-semibold flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                Professor / Orientador
              </Label>
              {isEnfermagemFsss && (
                <span className="text-[10px] text-cyan-300 font-bold">FSSS Enfermagem</span>
              )}
            </div>

            <Input
              id="work-advisor"
              list={isEnfermagemFsss ? 'fsss-advisors-list' : undefined}
              placeholder="Digite o nome do(a) professor(a)..."
              value={project.academic.advisor}
              onChange={(e) => handleAcademicChange('advisor', e.target.value)}
              className="text-xs h-9 bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 font-medium"
            />

            {isEnfermagemFsss && (
              <>
                <datalist id="fsss-advisors-list">
                  {FSSS_ENFERMAGEM_ADVISORS.map((adv) => (
                    <option key={adv} value={adv} />
                  ))}
                </datalist>

                <Select
                  onValueChange={(val) => handleAcademicChange('advisor', val)}
                >
                  <SelectTrigger className="h-7 text-[11px] bg-cyan-950/60 border-cyan-500/30 text-cyan-200 font-semibold">
                    <SelectValue placeholder="Ou escolha da lista de professores de Enfermagem (FSSS)..." />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/20 text-white max-h-60">
                    {FSSS_ENFERMAGEM_ADVISORS.map((adv) => (
                      <SelectItem key={adv} value={adv} className="text-xs">
                        {adv}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </>
            )}
          </div>

          {/* Nature Text for Folha de Rosto */}
          <div className="space-y-1.5 sm:col-span-2 pt-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="nature-text" className="text-xs font-semibold text-cyan-300 flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                Texto de Natureza do Trabalho (Folha de Rosto)
              </Label>

              {isEnfermagemFsss && (
                <button
                  type="button"
                  onClick={() => {
                    const updated = buildFsssEnfermagemNatureText(project.academic.discipline || 'Anatomia Humana');
                    handleSettingChange('natureText', updated);
                    showSuccess('Texto de natureza atualizado para o padrão Enfermagem FSSS!');
                  }}
                  className="text-[10px] font-bold text-cyan-400 hover:underline"
                >
                  Restaurar Padrão FSSS
                </button>
              )}
            </div>

            <textarea
              id="nature-text"
              rows={3}
              value={project.settings.natureText}
              onChange={(e) => handleSettingChange('natureText', e.target.value)}
              placeholder="Ex: Trabalho acadêmico apresentado à Faculdade Santíssimo Sacramento – FSSS..."
              className="w-full p-2.5 text-xs bg-black/40 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-cyan-400 focus:outline-none leading-relaxed"
            />
          </div>
        </div>

        {/* Data */}
        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
          <Label className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            Ano de Apresentação
          </Label>
          <div className="w-28">
            <Input
              id="year-only"
              value={project.academic.year}
              onChange={(e) => handleAcademicChange('year', e.target.value)}
              placeholder="2026"
              className="text-xs h-8 bg-black/40 border-white/20 text-white text-center"
            />
          </div>
        </div>
      </div>

      {/* Button to Next Step */}
      <div className="flex justify-end pt-2">
        <Button
          onClick={handleNextStep}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 h-9 text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/20"
        >
          Estrutura & Sumário →
        </Button>
      </div>
    </div>
  );
};