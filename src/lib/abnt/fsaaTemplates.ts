import { AbntProject } from '@/types/abnt';
import { DEFAULT_ABNT_SETTINGS } from './abntConfig';

export interface FsaaCourseTemplate {
  id: string;
  courseName: string;
  project: AbntProject;
}

const FSAA_LOGO = '/logo_fsaa.png';

export const FSAA_COURSES = [
  { name: 'Administração', prefix: 'CURSO DE BACHARELADO EM ADMINISTRAÇÃO' },
  { name: 'Análise e Desenvolvimento de Sistemas', prefix: 'CURSO SUPERIOR DE TECNOLOGIA EM ANÁLISE E DESENVOLVIMENTO DE SISTEMAS' },
  { name: 'Biomedicina', prefix: 'CURSO DE BACHARELADO EM BIOMEDICINA' },
  { name: 'Ciências Contábeis', prefix: 'CURSO DE BACHARELADO EM CIÊNCIAS CONTÁBEIS' },
  { name: 'Direito', prefix: 'CURSO DE BACHARELADO EM DIREITO' },
  { name: 'Enfermagem', prefix: 'CURSO DE BACHARELADO EM ENFERMAGEM' },
  { name: 'Engenharia de Produção', prefix: 'CURSO DE BACHARELADO EM ENGENHARIA DE PRODUÇÃO' },
  { name: 'Farmácia', prefix: 'CURSO DE BACHARELADO EM FARMÁCIA' },
  { name: 'Fisioterapia', prefix: 'CURSO DE BACHARELADO EM FISIOTERAPIA' },
  { name: 'Gestão de Recursos Humanos', prefix: 'CURSO SUPERIOR DE TECNOLOGIA EM GESTÃO DE RECURSOS HUMANOS' },
  { name: 'Logística', prefix: 'CURSO SUPERIOR DE TECNOLOGIA EM LOGÍSTICA' },
  { name: 'Pedagogia', prefix: 'CURSO DE LICENCIATURA EM PEDAGOGIA' },
  { name: 'Odontologia', prefix: 'CURSO DE BACHARELADO EM ODONTOLOGIA' },
];

const createFsaaProject = (courseObj: { name: string; prefix: string }, idSuffix: string): AbntProject => {
  return {
    id: `fsaa-tpl-${idSuffix}`,
    title: `Trabalho Acadêmico - ${courseObj.prefix}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    institution: {
      name: 'FACULDADE SANTO ANTÔNIO',
      course: courseObj.prefix,
      city: 'ALAGOINHAS',
      state: 'BA',
      logoUrl: FSAA_LOGO,
    },
    students: [{ id: 'st-fsaa-1', name: '' }],
    academic: {
      discipline: 'Metodologia Científica e Pesquisa',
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
        id: `sec-fsaa-intro-${idSuffix}`,
        title: 'INTRODUÇÃO',
        level: 1,
        type: 'introducao',
        order: 1,
        content: '',
      },
      {
        id: `sec-fsaa-obj-${idSuffix}`,
        title: 'OBJETIVOS',
        level: 1,
        type: 'secao',
        order: 2,
        content: '',
      },
      {
        id: `sec-fsaa-objg-${idSuffix}`,
        title: 'Objetivo Geral',
        level: 2,
        type: 'subsecao',
        order: 3,
        content: '',
      },
      {
        id: `sec-fsaa-obje-${idSuffix}`,
        title: 'Objetivos Específicos',
        level: 2,
        type: 'subsecao',
        order: 4,
        content: '',
      },
      {
        id: `sec-fsaa-met-${idSuffix}`,
        title: 'METODOLOGIA',
        level: 1,
        type: 'secao',
        order: 5,
        content: '',
      },
      {
        id: `sec-fsaa-des-${idSuffix}`,
        title: 'DESENVOLVIMENTO',
        level: 1,
        type: 'secao',
        order: 6,
        content: '',
      },
      {
        id: `sec-fsaa-con-${idSuffix}`,
        title: 'CONSIDERAÇÕES FINAIS',
        level: 1,
        type: 'conclusao',
        order: 7,
        content: '',
      },
    ],
    references: [],
  };
};

export const FSAA_TEMPLATES: FsaaCourseTemplate[] = FSAA_COURSES.map((course, idx) => ({
  id: `fsaa-${idx + 1}`,
  courseName: course.prefix,
  project: createFsaaProject(course, `fsaa${idx + 1}`),
}));