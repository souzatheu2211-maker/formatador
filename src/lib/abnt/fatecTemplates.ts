import { AbntProject } from '@/types/abnt';
import { DEFAULT_ABNT_SETTINGS } from './abntConfig';

export interface FatecCourseTemplate {
  id: string;
  courseName: string;
  project: AbntProject;
}

const FATEC_LOGO = '/logo_fatec.png';

const createFatecProject = (courseName: string, idSuffix: string): AbntProject => {
  const fullCourseName = `CURSO DE BACHARELADO EM ${courseName.toUpperCase()}`;
  return {
    id: `fatec-tpl-${idSuffix}`,
    title: `Trabalho Acadêmico - ${fullCourseName}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    institution: {
      name: 'FACULDADE DE TECNOLOGIA E CIÊNCIAS DA BAHIA',
      course: fullCourseName,
      city: 'ALAGOINHAS',
      state: 'BA',
      logoUrl: FATEC_LOGO,
    },
    students: [{ id: 'st-fatec-1', name: '' }],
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
        id: `sec-fatec-intro-${idSuffix}`,
        title: 'INTRODUÇÃO',
        level: 1,
        type: 'introducao',
        order: 1,
        content: '',
      },
      {
        id: `sec-fatec-obj-${idSuffix}`,
        title: 'OBJETIVOS',
        level: 1,
        type: 'secao',
        order: 2,
        content: '',
      },
      {
        id: `sec-fatec-objg-${idSuffix}`,
        title: 'Objetivo Geral',
        level: 2,
        type: 'subsecao',
        order: 3,
        content: '',
      },
      {
        id: `sec-fatec-met-${idSuffix}`,
        title: 'METODOLOGIA',
        level: 1,
        type: 'secao',
        order: 4,
        content: '',
      },
      {
        id: `sec-fatec-des-${idSuffix}`,
        title: 'DESENVOLVIMENTO',
        level: 1,
        type: 'secao',
        order: 5,
        content: '',
      },
      {
        id: `sec-fatec-con-${idSuffix}`,
        title: 'CONSIDERAÇÕES FINAIS',
        level: 1,
        type: 'conclusao',
        order: 6,
        content: '',
      },
    ],
    references: [],
  };
};

export const FATEC_COURSES = [
  'Administração',
  'Arquitetura e Urbanismo',
  'Ciências Contábeis',
  'Direito',
  'Educação Física',
  'Enfermagem',
  'Engenharia Civil',
  'Engenharia de Produção',
  'Engenharia Elétrica',
  'Engenharia Mecânica',
  'Odontologia',
  'Pedagogia',
  'Teologia',
];

export const FATEC_TEMPLATES: FatecCourseTemplate[] = FATEC_COURSES.map((course, idx) => ({
  id: `fatec-${idx + 1}`,
  courseName: `Curso de Bacharelado em ${course}`,
  project: createFatecProject(course, `f${idx + 1}`),
}));