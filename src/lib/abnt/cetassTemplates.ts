import { AbntProject } from '@/types/abnt';
import { DEFAULT_ABNT_SETTINGS } from './abntConfig';

export interface CetassCourseTemplate {
  id: string;
  courseName: string;
  project: AbntProject;
}

const CETASS_LOGO = '/logo_cetass.png';

const createCetassProject = (courseName: string, idSuffix: string): AbntProject => {
  const fullCourseName = `CURSO ${courseName.toUpperCase()}`;
  return {
    id: `cetass-tpl-${idSuffix}`,
    title: `Trabalho Acadêmico - ${fullCourseName}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    institution: {
      name: 'CENTRO TECNOLÓGICO DE APRENDIZAGEM SRA. SANTANA',
      course: fullCourseName,
      city: 'ALAGOINHAS',
      state: 'BA',
      logoUrl: CETASS_LOGO,
    },
    students: [{ id: 'st-cetass-1', name: '' }],
    academic: {
      discipline: 'Formação Técnica e Profissional',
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
        id: `sec-cetass-intro-${idSuffix}`,
        title: 'INTRODUÇÃO',
        level: 1,
        type: 'introducao',
        order: 1,
        content: '',
      },
      {
        id: `sec-cetass-obj-${idSuffix}`,
        title: 'OBJETIVOS',
        level: 1,
        type: 'secao',
        order: 2,
        content: '',
      },
      {
        id: `sec-cetass-objg-${idSuffix}`,
        title: 'Objetivo Geral',
        level: 2,
        type: 'subsecao',
        order: 3,
        content: '',
      },
      {
        id: `sec-cetass-obje-${idSuffix}`,
        title: 'Objetivos Específicos',
        level: 2,
        type: 'subsecao',
        order: 4,
        content: '',
      },
      {
        id: `sec-cetass-met-${idSuffix}`,
        title: 'METODOLOGIA',
        level: 1,
        type: 'secao',
        order: 5,
        content: '',
      },
      {
        id: `sec-cetass-des-${idSuffix}`,
        title: 'DESENVOLVIMENTO',
        level: 1,
        type: 'secao',
        order: 6,
        content: '',
      },
      {
        id: `sec-cetass-con-${idSuffix}`,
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

export const CETASS_COURSES = [
  'Técnico em Enfermagem',
  'Técnico em Nutrição e Dietética',
  'Técnico em Análises Clínicas',
  'Técnico em Radiologia',
  'Técnico em Saúde Bucal',
  'Especialização em Instrumentação Cirúrgica',
  'Especialização em Enfermagem do Trabalho',
  'Atendente de Farmácia',
  'Massoterapia',
  'Posicionamento Radiológico',
  'Gestão',
  'Técnico em Logística',
  'Indústria',
  'Técnico em Meio Ambiente',
  'Técnico em Segurança do Trabalho',
  'Técnico em Mecânica',
];

export const CETASS_TEMPLATES: CetassCourseTemplate[] = CETASS_COURSES.map((course, idx) => ({
  id: `cetass-${idx + 1}`,
  courseName: `Curso ${course}`,
  project: createCetassProject(course, `c${idx + 1}`),
}));