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
    students: [{ id: 'st-cetass-1', name: 'NOME DO ESTUDANTE' }],
    academic: {
      discipline: 'Formação Técnica e Profissional',
      advisor: 'Prof. Dr. Orientador CETASS',
      title: `TÍTULO DO TRABALHO ACADÊMICO - ${fullCourseName}`,
      subtitle: 'Subtítulo explicativo sobre a pesquisa realizada no CETASS',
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
        content: `<p>Este trabalho acadêmico insere-se no âmbito do ${fullCourseName} do Centro Tecnológico de Aprendizagem Sra. Santana (CETASS).</p><p>Apresentam-se a contextualização do tema, a justificativa e a relevância prática para o exercício profissional na área técnica.</p>`,
      },
      {
        id: `sec-cetass-obj-${idSuffix}`,
        title: 'OBJETIVOS',
        level: 1,
        type: 'secao',
        order: 2,
        content: '<p>Apresentam-se a seguir o objetivo geral e os objetivos específicos deste estudo técnico.</p>',
      },
      {
        id: `sec-cetass-objg-${idSuffix}`,
        title: 'Objetivo Geral',
        level: 2,
        type: 'subsecao',
        order: 3,
        content: `<p>Analisar as rotinas práticas e a fundamentação teórica aplicada às atividades do ${fullCourseName}.</p>`,
      },
      {
        id: `sec-cetass-obje-${idSuffix}`,
        title: 'Objetivos Específicos',
        level: 2,
        type: 'subsecao',
        order: 4,
        content: '<p>• Mapear os procedimentos operacionais padrão da área.<br/>• Investigar as normativas de segurança e qualidade.<br/>• Propor melhorias aplicáveis ao ambiente profissional.</p>',
      },
      {
        id: `sec-cetass-met-${idSuffix}`,
        title: 'METODOLOGIA',
        level: 1,
        type: 'secao',
        order: 5,
        content: '<p>O estudo caracteriza-se como uma pesquisa descritiva de abordagem bibliográfica e aplicada, embasada na legislação profissional técnica e manuais operacionais vigentes.</p>',
      },
      {
        id: `sec-cetass-des-${idSuffix}`,
        title: 'DESENVOLVIMENTO',
        level: 1,
        type: 'secao',
        order: 6,
        content: '<p>Exposição fundamentada dos conceitos, estudo de casos práticos e análise técnica relevante para a formação profissional.</p>',
      },
      {
        id: `sec-cetass-con-${idSuffix}`,
        title: 'CONSIDERAÇÕES FINAIS',
        level: 1,
        type: 'conclusao',
        order: 7,
        content: '<p>Conclui-se que o rigor normativo e o conhecimento técnico adquiridos no CETASS fortalecem a empregabilidade e a atuação de excelência do estudante.</p>',
      },
    ],
    references: [
      {
        id: `ref-cetass-1-${idSuffix}`,
        type: 'livro',
        author: 'SANTOS, Carlos Eduardo',
        title: 'Manual Prático de Formação Técnica e Profissional',
        edition: '1',
        city: 'Alagoinhas',
        publisher: 'Editora CETASS',
        year: '2026',
      },
    ],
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