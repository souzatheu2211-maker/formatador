import { AbntProject } from '@/types/abnt';
import { DEFAULT_ABNT_SETTINGS } from './abntConfig';

export interface FsssCourseTemplate {
  id: string;
  courseName: string;
  iconName: string;
  project: AbntProject;
}

const FSSS_LOGO = '/logo_fsss.png';
const ENFERMAGEM_LOGO = '/logo_enfermagem.png';

export const FSSS_ENFERMAGEM_ADVISORS = [
  'Ms. Edlam de Souza Santos',
  'Ms. Adeânio Almeida Lima',
  'Esp. Ana Lívia dos Santos Santana',
  'Dra. Daniele Santos de Jesus Vieira',
  'Dra. Simone da Silva Oliveira',
  'Ms. Vallesca Ihasmim Oliveira Chaves',
  'Esp. Engracia Figueiredo Lima',
  'Ms. Michelli Maia Moreira',
  'Ms. Rafael Bastos de Jesus',
  'Dra. Cláudia Cerqueira Graça Carneiro',
  'Esp. Layse Kelle Silva Lírio',
  'Ms. Giovanna Santana Queiroz',
  'Ms. Denize Ferreira Lima',
  'Ms. Silvio de Jesus Cruz',
  'Ms. Solange da Silva Fiscina',
  'Dra. Jeane Denise de Souza Menezes',
  'Ms. Jorge Ubiratan de Almeida Silva Júnior',
  'Ms. Márcio Santos da Conceição',
  'Ms. Karla Florence Palma de Oliveira',
  'Ms. Márcia Rebeca Rocha de Souza',
  'Dr. Moacir Lira de Oliveira',
];

export const FSSS_ENFERMAGEM_DISCIPLINES = [
  'Anatomia Humana',
  'Biologia Celular',
  'Bases Históricas da Enfermagem',
  'Bioquímica',
  'Oficina de Leitura e Produção Textual',
  'Histologia e Embriologia',
  'Fundamentos Sócio-Antropológicos',
  'Psicologia em Saúde',
  'Informática em Saúde',
  'Fisiologia Humana',
  'Saúde e Responsabilidade Ambiental',
  'Parasitologia',
  'Biofísica',
  'Fundamentos da Nutrição e Dietética',
  'Microbiologia',
  'Genética e Evolução',
  'Imunologia',
  'Saúde Coletiva I',
  'Farmacologia I',
  'Bioestatística',
  'Processos Patológicos',
  'História e Cultura Afro-Brasileira e Indígena',
  'Teologia',
  'Comunicação e Expressão Oral e Escrita',
  'Educação em Saúde',
  'Ética e Bioética para a Enfermagem',
  'Farmacologia II',
  'Epidemiologia',
  'Semiologia na Enfermagem',
  'Enfermagem em Saúde Coletiva II',
  'Enfermagem na Saúde do Trabalhador',
  'Metodologia Científica',
  'Biossegurança em Enfermagem',
  'Semiotécnica na Enfermagem',
  'Enfermagem na Clínica Médica',
  'Enfermagem na Clínica Cirúrgica e CME',
  'Enfermagem na Saúde da Criança I',
  'Enfermagem na Saúde da Criança II',
  'Enfermagem na Saúde da Mulher I',
  'Enfermagem na Saúde da Mulher II',
  'Cuidados de Enfermagem ao Paciente Crítico',
  'Enfermagem na Saúde da Pessoa Idosa',
  'Enfermagem em Saúde Mental',
  'Gerenciamento em Enfermagem',
  'LIBRAS',
  'Optativa I',
  'Optativa II',
  'Enfermagem Oncológica',
  'Auditoria em Enfermagem',
  'Interpretação de Exames Diagnósticos',
  'Enfermagem em Nefrologia',
  'Enfermagem Estética e Dermatológica',
  'Enfermagem na Atenção às Diversidades',
  'Enfermagem em Pacientes Portadores de Doenças Crônicas',
  'Assistência de Enfermagem Domiciliar (Home Care)',
  'Empreendedorismo',
  'Família e Sociedade',
];

export function buildFsssEnfermagemNatureText(disciplineName: string): string {
  const name = disciplineName.trim() || '[NOME DA DISCIPLINA]';
  return `Trabalho acadêmico apresentado à Faculdade Santíssimo Sacramento – FSSS, como requisito parcial para avaliação da disciplina de ${name}, do curso de Bacharelado em Enfermagem.`;
}

const createFsssProject = (courseName: string, idSuffix: string): AbntProject => {
  const isEnfermagem = courseName.toLowerCase().includes('enfermagem');
  const defaultDiscipline = isEnfermagem ? 'Anatomia Humana' : 'Metodologia do Trabalho Científico';
  const defaultAdvisor = isEnfermagem ? 'Ms. Edlam de Souza Santos' : '';

  const natureText = isEnfermagem
    ? buildFsssEnfermagemNatureText(defaultDiscipline)
    : DEFAULT_ABNT_SETTINGS.natureText;

  return {
    id: `fsss-tpl-${idSuffix}`,
    title: `Trabalho Acadêmico - ${courseName}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    institution: {
      name: 'FACULDADE SANTÍSSIMO SACRAMENTO',
      course: `CURSO DE BACHARELADO EM ${courseName.toUpperCase()}`,
      city: 'ALAGOINHAS',
      state: 'BA',
      logoUrl: isEnfermagem ? ENFERMAGEM_LOGO : FSSS_LOGO,
    },
    students: [{ id: 'st-fsss-1', name: '' }],
    academic: {
      discipline: defaultDiscipline,
      advisor: defaultAdvisor,
      title: '',
      subtitle: '',
      workType: 'Trabalho acadêmico',
      year: '2026',
      useOnlyYear: true,
    },
    settings: {
      ...DEFAULT_ABNT_SETTINGS,
      natureText: natureText,
    },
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
  };
};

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