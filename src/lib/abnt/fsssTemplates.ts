import { AbntProject } from '@/types/abnt';
import { DEFAULT_ABNT_SETTINGS } from './abntConfig';

export interface FsssCourseTemplate {
  id: string;
  courseName: string;
  iconName: string;
  project: AbntProject;
}

const FSSS_LOGO = '/logo_fsss.png';

const createFsssProject = (courseName: string, idSuffix: string): AbntProject => ({
  id: `fsss-tpl-${idSuffix}`,
  title: `Trabalho Acadêmico - ${courseName}`,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  institution: {
    name: 'FACULDADE SANTÍSSIMO SACRAMENTO',
    course: `CURSO DE BACHARELADO EM ${courseName.toUpperCase()}`,
    city: 'ALAGOINHAS',
    state: 'BA',
    logoUrl: FSSS_LOGO,
  },
  students: [{ id: 'st-fsss-1', name: '' }],
  academic: {
    discipline: 'Metodologia do Trabalho Científico',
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
      id: `sec-fsss-intro-${idSuffix}`,
      title: 'INTRODUÇÃO',
      level: 1,
      type: 'introducao',
      order: 1,
      content: '',
    },
    {
      id: `sec-fsss-obj-${idSuffix}`,
      title: 'OBJETIVOS',
      level: 1,
      type: 'secao',
      order: 2,
      content: '',
    },
    {
      id: `sec-fsss-objg-${idSuffix}`,
      title: 'Objetivo Geral',
      level: 2,
      type: 'subsecao',
      order: 3,
      content: '',
    },
    {
      id: `sec-fsss-obje-${idSuffix}`,
      title: 'Objetivos Específicos',
      level: 2,
      type: 'subsecao',
      order: 4,
      content: '',
    },
    {
      id: `sec-fsss-met-${idSuffix}`,
      title: 'METODOLOGIA',
      level: 1,
      type: 'secao',
      order: 5,
      content: '',
    },
    {
      id: `sec-fsss-des-${idSuffix}`,
      title: 'DESENVOLVIMENTO',
      level: 1,
      type: 'secao',
      order: 6,
      content: '',
    },
    {
      id: `sec-fsss-con-${idSuffix}`,
      title: 'CONSIDERAÇÕES FINAIS',
      level: 1,
      type: 'conclusao',
      order: 7,
      content: '',
    },
  ],
  references: [],
});

export const FSSS_TEMPLATES: FsssCourseTemplate[] = [
  {
    id: 'enfermagem',
    courseName: 'Enfermagem',
    iconName: 'HeartPulse',
    project: createFsssProject('Enfermagem', 'enf'),
  },
  {
    id: 'direito',
    courseName: 'Direito',
    iconName: 'Scale',
    project: createFsssProject('Direito', 'dir'),
  },
  {
    id: 'contabeis',
    courseName: 'Ciências Contábeis',
    iconName: 'Calculator',
    project: createFsssProject('Ciências Contábeis', 'cc'),
  },
  {
    id: 'pedagogia',
    courseName: 'Pedagogia',
    iconName: 'GraduationCap',
    project: createFsssProject('Pedagogia', 'ped'),
  },
  {
    id: 'psicologia',
    courseName: 'Psicologia',
    iconName: 'Brain',
    project: createFsssProject('Psicologia', 'psi'),
  },
  {
    id: 'si',
    courseName: 'Sistemas de Informação',
    iconName: 'Laptop',
    project: createFsssProject('Sistemas de Informação', 'si'),
  },
  {
    id: 'eng-producao',
    courseName: 'Engenharia de Produção',
    iconName: 'Cog',
    project: createFsssProject('Engenharia de Produção', 'eng'),
  },
  {
    id: 'administracao',
    courseName: 'Administração',
    iconName: 'Briefcase',
    project: createFsssProject('Administração', 'adm'),
  },
];