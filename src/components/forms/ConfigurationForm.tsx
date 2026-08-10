import React from 'react';
import { Building2, UserPlus, Trash2, Upload, Image as ImageIcon, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { AbntProject } from '@/types/abnt';
import { showSuccess } from '@/utils/toast';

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
    onChange({
      ...project,
      academic: {
        ...project.academic,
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

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        handleInstitutionChange('logoUrl', url);
        showSuccess('Logo da instituição enviada com sucesso!');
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
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-600" />
          1. Configuração Geral do Trabalho
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Informe os dados institucionais, autores e informações acadêmicas do documento.
        </p>
      </div>

      {/* Instituição & Logo */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 sm:space-y-6">
        <h3 className="text-sm sm:text-md font-semibold text-slate-800 border-b border-slate-100 pb-2">
          Dados da Instituição
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <Label htmlFor="inst-name" className="text-xs">Nome da Instituição</Label>
            <Input
              id="inst-name"
              placeholder="Ex: Universidade Federal de São Paulo (UNIFESP)"
              value={project.institution.name}
              onChange={(e) => handleInstitutionChange('name', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inst-course" className="text-xs">Nome do Curso</Label>
            <Input
              id="inst-course"
              placeholder="Ex: Faculdade de Direito / Curso de Engenharia"
              value={project.institution.course}
              onChange={(e) => handleInstitutionChange('course', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inst-city" className="text-xs">Cidade</Label>
            <Input
              id="inst-city"
              placeholder="Ex: São Paulo"
              value={project.institution.city}
              onChange={(e) => handleInstitutionChange('city', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inst-state" className="text-xs">Estado (UF)</Label>
            <Input
              id="inst-state"
              placeholder="Ex: SP"
              value={project.institution.state}
              onChange={(e) => handleInstitutionChange('state', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Logo Upload */}
        <div className="pt-2">
          <Label className="block mb-2 text-xs font-semibold">Logo da Instituição (Opcional)</Label>
          {project.institution.logoUrl ? (
            <div className="flex items-center space-x-4 p-3 border border-slate-200 rounded-lg bg-slate-50">
              <img
                src={project.institution.logoUrl}
                alt="Logo da Instituição"
                className="h-14 sm:h-16 w-auto object-contain bg-white p-1 rounded border border-slate-200"
              />
              <div className="space-y-1">
                <p className="text-xs text-slate-600 font-medium">Logo adicionada</p>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleRemoveLogo}
                  className="h-7 text-xs px-2"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-1" />
                  Remover logo
                </Button>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 sm:p-6 text-center hover:border-indigo-400 transition-colors bg-slate-50">
              <ImageIcon className="w-6 h-6 sm:w-8 sm:h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-[11px] text-slate-600 mb-2">
                PNG, JPG, JPEG, SVG
              </p>
              <label htmlFor="logo-upload" className="cursor-pointer">
                <Button variant="outline" size="sm" className="pointer-events-none text-xs" asChild>
                  <span>
                    <Upload className="w-3.5 h-3.5 mr-1" />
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
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <h3 className="text-sm sm:text-md font-semibold text-slate-800">
            Dados do(s) Aluno(s) / Autor(es)
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddStudent}
            className="text-xs text-indigo-600 border-indigo-200 hover:bg-indigo-50"
          >
            <UserPlus className="w-3.5 h-3.5 mr-1" />
            Adicionar aluno
          </Button>
        </div>

        <div className="space-y-3">
          {project.students.map((student, idx) => (
            <div key={student.id} className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-slate-400 w-5 text-right">
                {idx + 1}.
              </span>
              <Input
                placeholder="Nome completo do aluno"
                value={student.name}
                onChange={(e) => handleStudentNameChange(student.id, e.target.value)}
                className="flex-1 text-xs sm:text-sm"
              />
              {project.students.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveStudent(student.id)}
                  className="text-slate-400 hover:text-red-600 h-8 w-8"
                  title="Remover este aluno"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Dados Acadêmicos */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 sm:space-y-6">
        <h3 className="text-sm sm:text-md font-semibold text-slate-800 border-b border-slate-100 pb-2">
          Dados do Trabalho
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="work-title" className="text-xs">Título do Trabalho</Label>
            <Input
              id="work-title"
              placeholder="Ex: O IMPACTO DA INTELIGÊNCIA ARTIFICIAL NA SOCIEDADE"
              value={project.academic.title}
              onChange={(e) => handleAcademicChange('title', e.target.value)}
              className="font-medium uppercase text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="work-subtitle" className="text-xs">Subtítulo (se houver)</Label>
            <Input
              id="work-subtitle"
              placeholder="Ex: Uma análise ética sobre a automação no trabalho"
              value={project.academic.subtitle || ''}
              onChange={(e) => handleAcademicChange('subtitle', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="work-type" className="text-xs">Tipo de Trabalho</Label>
            <Select
              value={project.academic.workType}
              onValueChange={(val) => handleAcademicChange('workType', val)}
            >
              <SelectTrigger id="work-type" className="text-xs sm:text-sm">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Trabalho acadêmico">Trabalho acadêmico</SelectItem>
                <SelectItem value="Seminário">Seminário</SelectItem>
                <SelectItem value="Relatório">Relatório</SelectItem>
                <SelectItem value="Projeto">Projeto de Pesquisa</SelectItem>
                <SelectItem value="Artigo">Artigo Científico</SelectItem>
                <SelectItem value="Pesquisa">Pesquisa Acadêmica</SelectItem>
                <SelectItem value="TCC">Trabalho de Conclusão de Curso (TCC)</SelectItem>
                <SelectItem value="Outro">Outro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="work-discipline" className="text-xs">Disciplina</Label>
            <Input
              id="work-discipline"
              placeholder="Ex: Metodologia da Pesquisa"
              value={project.academic.discipline}
              onChange={(e) => handleAcademicChange('discipline', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="work-advisor" className="text-xs">Professor / Orientador</Label>
            <Input
              id="work-advisor"
              placeholder="Ex: Prof. Dr. Carlos Eduardo Silva"
              value={project.academic.advisor}
              onChange={(e) => handleAcademicChange('advisor', e.target.value)}
              className="text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Data */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-800">
              <Calendar className="w-4 h-4 text-indigo-600" />
              Data
            </Label>
            <div className="flex items-center space-x-2">
              <Switch
                id="only-year"
                checked={project.academic.useOnlyYear}
                onCheckedChange={(checked) => handleAcademicChange('useOnlyYear', checked)}
              />
              <Label htmlFor="only-year" className="text-xs text-slate-600 font-normal">
                Usar somente ano
              </Label>
            </div>
          </div>

          {project.academic.useOnlyYear ? (
            <div className="w-36">
              <Label htmlFor="year-only" className="text-xs text-slate-500">Ano</Label>
              <Input
                id="year-only"
                value={project.academic.year}
                onChange={(e) => handleAcademicChange('year', e.target.value)}
                placeholder="2025"
                className="text-xs"
              />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 max-w-xs">
              <div>
                <Label htmlFor="day" className="text-xs text-slate-500">Dia</Label>
                <Input
                  id="day"
                  value={project.academic.day || ''}
                  onChange={(e) => handleAcademicChange('day', e.target.value)}
                  placeholder="15"
                  className="text-xs"
                />
              </div>
              <div>
                <Label htmlFor="month" className="text-xs text-slate-500">Mês</Label>
                <Input
                  id="month"
                  value={project.academic.month || ''}
                  onChange={(e) => handleAcademicChange('month', e.target.value)}
                  placeholder="Maio"
                  className="text-xs"
                />
              </div>
              <div>
                <Label htmlFor="year" className="text-xs text-slate-500">Ano</Label>
                <Input
                  id="year"
                  value={project.academic.year}
                  onChange={(e) => handleAcademicChange('year', e.target.value)}
                  placeholder="2025"
                  className="text-xs"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Button to Next Step */}
      <div className="flex justify-end pt-2">
        <Button
          onClick={onNext}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 text-xs sm:text-sm font-semibold"
        >
          Estrutura & Sumário →
        </Button>
      </div>
    </div>
  );
};