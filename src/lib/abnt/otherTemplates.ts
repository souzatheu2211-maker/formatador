import { AbntProject } from '@/types/abnt';
import { DEFAULT_ABNT_SETTINGS } from './abntConfig';

export interface OtherCourseTemplate {
  id: string;
  institutionName: string;
  courseName: string;
  city: string;
  state: string;
  category: string;
  project: AbntProject;
}

const createOtherProject = (instName: string, courseName: string, city: string, state: string, idSuffix: string): AbntProject => ({
  id: `other-tpl-${idSuffix}`,
  title: `Trabalho Acadêmico - ${instName}`,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  institution: {
    name: instName.toUpperCase(),
    course: `CURSO DE ${courseName.toUpperCase()}`,
    city: city.toUpperCase(),
    state: state.toUpperCase(),
    logoUrl: '',
  },
  students: [{ id: 'st-other-1', name: '' }],
  academic: {
    discipline: '',
    advisor: '',
    title: '',
    subtitle: '',
    workType: 'Trabalho acadêmico',
    year: '2026',
    useOnlyYear: true,
  },
  settings: DEFAULT_ABNT_SETTINGS,
  sections: [
    {
      id: `sec-other-intro-${idSuffix}`,
      title: 'INTRODUÇÃO',
      level: 1,
      type: 'introducao',
      order: 1,
      content: '',
    },
    {
      id: `sec-other-obj-${idSuffix}`,
      title: 'OBJETIVOS',
      level: 1,
      type: 'secao',
      order: 2,
      content: '',
    },
    {
      id: `sec-other-objg-${idSuffix}`,
      title: 'Objetivo Geral',
      level: 2,
      type: 'subsecao',
      order: 3,
      content: '',
    },
    {
      id: `sec-other-met-${idSuffix}`,
      title: 'METODOLOGIA',
      level: 1,
      type: 'secao',
      order: 4,
      content: '',
    },
    {
      id: `sec-other-con-${idSuffix}`,
      title: 'CONSIDERAÇÕES FINAIS',
      level: 1,
      type: 'conclusao',
      order: 5,
      content: '',
    },
  ],
  references: [],
});

export const OTHER_INSTITUTION_TEMPLATES: OtherCourseTemplate[] = [
  {
    id: 'fatec-alagoinhas',
    institutionName: 'FACULDADE DE TECNOLOGIA DA BAHIA',
    courseName: 'Análise e Desenvolvimento de Sistemas',
    city: 'Alagoinhas',
    state: 'BA',
    category: 'Alagoinhas - BA',
    project: createOtherProject('FACULDADE DE TECNOLOGIA DA BAHIA', 'Análise e Desenvolvimento de Sistemas', 'Alagoinhas', 'BA', 'fatec-1'),
  },
  {
    id: 'sra-santana-alagoinhas',
    institutionName: 'CENTRO DE APRENDIZAGEM SRA. SANTANA',
    courseName: 'Técnico / Formação Acadêmica',
    city: 'Alagoinhas',
    state: 'BA',
    category: 'Alagoinhas - BA',
    project: createOtherProject('CENTRO DE APRENDIZAGEM SRA. SANTANA', 'Técnico / Formação Acadêmica', 'Alagoinhas', 'BA', 'santana-1'),
  },
  {
    id: 'fsa-alagoinhas',
    institutionName: 'FACULDADE SANTO ANTONIO',
    courseName: 'Administração / Enfermagem',
    city: 'Alagoinhas',
    state: 'BA',
    category: 'Alagoinhas - BA',
    project: createOtherProject('FACULDADE SANTO ANTONIO', 'Administração', 'Alagoinhas', 'BA', 'fsa-1'),
  },
  {
    id: 'ufba-med',
    institutionName: 'Universidade Federal da Bahia (UFBA)',
    courseName: 'Medicina',
    city: 'Salvador',
    state: 'BA',
    category: 'Federais',
    project: createOtherProject('Universidade Federal da Bahia', 'Medicina', 'Salvador', 'BA', 'ufba-med'),
  },
  {
    id: 'unifacs-dir',
    institutionName: 'Universidade Salvador (UNIFACS)',
    courseName: 'Direito',
    city: 'Salvador',
    state: 'BA',
    category: 'Privadas',
    project: createOtherProject('Universidade Salvador - UNIFACS', 'Direito', 'Salvador', 'BA', 'unifacs-dir'),
  },
  {
    id: 'uneb-ped',
    institutionName: 'Universidade do Estado da Bahia (UNEB)',
    courseName: 'Pedagogia',
    city: 'Salvador',
    state: 'BA',
    category: 'Estaduais',
    project: createOtherProject('Universidade do Estado da Bahia', 'Pedagogia', 'Salvador', 'BA', 'uneb-ped'),
  },
];