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
  students: [{ id: 'st-fsss-1', name: 'NOME DO ESTUDANTE' }],
  academic: {
    discipline: 'Metodologia do Trabalho Científico',
    advisor: 'Prof. Dr. Orientador FSSS',
    title: `TÍTULO DO TRABALHO ACADÊMICO - ${courseName.toUpperCase()}`,
    subtitle: 'Subtítulo explicativo sobre a pesquisa realizada na FSSS',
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
      content: `<p>Este trabalho acadêmico insere-se no contexto dos estudos do Curso de Bacharelado em ${courseName} da Faculdade Santíssimo Sacramento (FSSS).</p><p>Apresentam-se aqui os aspectos gerais da pesquisa, contextualizando o problema de estudo e a importância científica para a formação profissional.</p>`,
    },
    {
      id: `sec-fsss-obj-${idSuffix}`,
      title: 'OBJETIVOS',
      level: 1,
      type: 'secao',
      order: 2,
      content: '<p>Apresentam-se a seguir o objetivo geral e os objetivos específicos deste estudo.</p>',
    },
    {
      id: `sec-fsss-objg-${idSuffix}`,
      title: 'Objetivo Geral',
      level: 2,
      type: 'subsecao',
      order: 3,
      content: `<p>Analisar as principais fundamentações teóricas e práticas relativas ao curso de ${courseName} no âmbito científico contemporâneo.</p>`,
    },
    {
      id: `sec-fsss-obje-${idSuffix}`,
      title: 'Objetivos Específicos',
      level: 2,
      type: 'subsecao',
      order: 4,
      content: '<p>• Identificar as diretrizes metodológicas aplicadas ao tema.<br/>• Investigar os impactos sociais e acadêmicos do objeto de estudo.<br/>• Propor recomendações para futuras pesquisas na área.</p>',
    },
    {
      id: `sec-fsss-met-${idSuffix}`,
      title: 'METODOLOGIA',
      level: 1,
      type: 'secao',
      order: 5,
      content: '<p>A pesquisa classifica-se como um estudo bibliográfico e descritivo, baseado na análise fundamentada de livros, artigos científicos e normativas oficiais pertinentes à temática abordada.</p>',
    },
    {
      id: `sec-fsss-des-${idSuffix}`,
      title: 'DESENVOLVIMENTO',
      level: 1,
      type: 'secao',
      order: 6,
      content: '<p>Nesta seção são expostos os dados teóricos essenciais, correlacionando os referenciais teóricos e os conceitos fundamentais para a solução da problemática investigada.</p>',
    },
    {
      id: `sec-fsss-con-${idSuffix}`,
      title: 'CONSIDERAÇÕES FINAIS',
      level: 1,
      type: 'conclusao',
      order: 7,
      content: '<p>Com base na investigação desenvolvida, conclui-se que o aprofundamento técnico e o rigor normativo na Faculdade Santíssimo Sacramento asseguram elevado nível científico às produções acadêmicas.</p>',
    },
  ],
  references: [
    {
      id: `ref-fsss-1-${idSuffix}`,
      type: 'livro',
      author: 'SILVA, Antônio Carlos da',
      title: 'Metodologia da Pesquisa e Redação Acadêmica',
      edition: '2',
      city: 'Alagoinhas',
      publisher: 'Editora FSSS',
      year: '2026',
    },
  ],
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