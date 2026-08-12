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
      discipline: 'Metodologia Científica e Pesquisa',
      advisor: 'Prof. Dr. Orientador FATEC',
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
        content: `<p>Este trabalho acadêmico insere-se no âmbito do ${fullCourseName} da Faculdade de Tecnologia e Ciências da Bahia (FATEC).</p><p>Apresentam-se a contextualização do tema, a justificativa e os objetivos principais da investigação científica.</p>`,
      },
      {
        id: `sec-fatec-obj-${idSuffix}`,
        title: 'OBJETIVOS',
        level: 1,
        type: 'secao',
        order: 2,
        content: '<p>Apresentam-se a seguir o objetivo geral e os objetivos específicos deste estudo.</p>',
      },
      {
        id: `sec-fatec-objg-${idSuffix}`,
        title: 'Objetivo Geral',
        level: 2,
        type: 'subsecao',
        order: 3,
        content: `<p>Analisar as principais fundamentações teóricas e práticas relativas ao ${fullCourseName}.</p>`,
      },
      {
        id: `sec-fatec-met-${idSuffix}`,
        title: 'METODOLOGIA',
        level: 1,
        type: 'secao',
        order: 4,
        content: '<p>A pesquisa classifica-se como um estudo bibliográfico e descritivo, baseado na revisão sistemática da literatura contemporânea.</p>',
      },
      {
        id: `sec-fatec-des-${idSuffix}`,
        title: 'DESENVOLVIMENTO',
        level: 1,
        type: 'secao',
        order: 5,
        content: '<p>Exposição dos referenciais teóricos e articulação crítica entre os conceitos investigados.</p>',
      },
      {
        id: `sec-fatec-con-${idSuffix}`,
        title: 'CONSIDERAÇÕES FINAIS',
        level: 1,
        type: 'conclusao',
        order: 6,
        content: '<p>Síntese dos principais achados da pesquisa, apontando as conclusões e sugestões para trabalhos futuros.</p>',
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