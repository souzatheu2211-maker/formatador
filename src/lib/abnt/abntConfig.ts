import { DocumentSettings, AbntProject } from '@/types/abnt';

export const DEFAULT_ABNT_SETTINGS: DocumentSettings = {
  paperSize: 'A4',
  marginTopCm: 3,
  marginBottomCm: 2,
  marginLeftCm: 3,
  marginRightCm: 2,
  fontFamily: 'Times New Roman',
  fontSizePt: 12,
  lineSpacing: '1.5',
  firstLineIndentCm: 1.25,
  pageNumberPosition: 'top-right',
  showPageNumbersOnPreTextual: false,
  natureText: 'Trabalho acadêmico apresentado como requisito parcial para obtenção de nota na disciplina.',
};

export const INITIAL_EMPTY_PROJECT: AbntProject = {
  id: 'proj-' + Date.now(),
  title: 'Meu Trabalho Acadêmico',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  institution: {
    name: 'FACULDADE SANTÍSSIMO SACRAMENTO',
    course: 'CURSO DE BACHARELADO',
    city: 'ALAGOINHAS',
    state: 'BA',
    logoUrl: '/logo_fsss.png',
  },
  students: [{ id: 'st-1', name: '' }],
  academic: {
    discipline: 'Metodologia Científica',
    advisor: '',
    title: '',
    subtitle: '',
    workType: 'Trabalho acadêmico',
    year: new Date().getFullYear().toString(),
    useOnlyYear: true,
  },
  sections: [
    {
      id: 'sec-intro',
      title: 'INTRODUÇÃO',
      level: 1,
      type: 'introducao',
      order: 1,
      content: '<p>Escreva aqui a introdução do seu trabalho...</p>',
    },
    {
      id: 'sec-obj',
      title: 'OBJETIVOS',
      level: 1,
      type: 'secao',
      order: 2,
      content: '<p>Apresente os objetivos gerais e específicos deste estudo...</p>',
    },
    {
      id: 'sec-metodo',
      title: 'METODOLOGIA',
      level: 1,
      type: 'secao',
      order: 3,
      content: '<p>Descreva os procedimentos metodológicos utilizados...</p>',
    },
    {
      id: 'sec-concl',
      title: 'CONSIDERAÇÕES FINAIS',
      level: 1,
      type: 'conclusao',
      order: 4,
      content: '<p>Síntese das considerações finais do seu trabalho...</p>',
    },
  ],
  references: [],
  settings: DEFAULT_ABNT_SETTINGS,
};

export const SAMPLE_PROJECT: AbntProject = INITIAL_EMPTY_PROJECT;