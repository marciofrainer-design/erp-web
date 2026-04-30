const ptBRTools = {
  header: {
    searchPlaceholder: "Pesquisar serviço...",
  },
  page: {
    defaultTitle: "Desbravador Web System",
    selectServicePrompt: "Selecione um cadastro no campo de busca para abrir a tela desejada.",
    selectCompanyPrompt: "Selecione a empresa para realizar as requisições ao backend.",
    toolTitle: {
      login: "Login",
      app45: "FrontWeb 4.5",
      config: "Configurações do Usuário",
      relatorios: "Gerenciador de Relatórios",
      integracoes: "Integrações",
      reservas: "Reservas Online",
    },
    welcomeMessage: "Bem-vindo, {{email}}!",
    invalidCredentials: "Login ou senha inválidos.",
  },
  appSearch: {
    title: "Serviços disponíveis",
    currentSelection: "Seleção atual: {{selected}}",
    noSelection: "Nenhum serviço selecionado",
    emptyResult: "Nenhum serviço encontrado para essa busca.",
    comingSoon: "Em breve",
    tree: {
      records: "Cadastros",
      infrastructure: "Infraestrutura",
      floor: "Andar",
      uh: "UH",
      coin: "Moeda",
      apartment: "Apartamento",
      queries: "Consultas",
      reservations: "Reservas",
      guests: "Hóspedes",
      reports: "Relatórios",
      occupancy: "Ocupação",
      averageDailyRate: "Diária média",
      maps: "Mapas",
      reservationMap: "Mapa de reservas",
      apartmentMap: "Mapa de apartamentos",
    },
  },
  appDashboard: {
    badge: "Espaço de trabalho",
    title: "Central de Ferramentas",
    subtitle:
      "Este dashboard inicial organiza os principais módulos e acelera o acesso aos serviços da operação.",
    selectCompanyHint: "Selecione uma empresa para habilitar os atalhos do App 4.5.",
    metrics: {
      available: "Serviços disponíveis",
      planned: "Em planejamento",
      total: "Total de serviços",
    },
    tools: {
      title: "Ferramentas",
      description: {
        app45: "Cadastros e operação principal do sistema.",
        reservas: "Gestão do fluxo de reservas online.",
        config: "Preferências e ajustes da conta.",
        relatorios: "Indicadores e relatórios operacionais.",
        integracoes: "Conexões com serviços externos.",
      },
    },
    quickAccess: {
      title: "Acesso rápido do App 4.5",
      open: "Abrir",
      description: {
        floor: "Gerencie andares e estrutura física.",
        uh: "Cadastre e mantenha unidades habitacionais.",
        coin: "Defina moedas e parâmetros monetários.",
      },
    },
  },
  sidebar: {
    quickNav: "Navegação Rápida",
    backToDashboard: "Voltar ao Dashboard",
    backToDashboardHint: "Retorne para a visão inicial com um clique.",
    tools: "Ferramentas",
  },
  login: {
    title: "Bem-vindo",
    subtitle:
      "Acesse sua conta na plataforma Desbravador Web System para gerenciar suas soluções em hotelaria de forma eficiente e inovadora.",
    fields: {
      emailLabel: "Email",
      emailPlaceholder: "nome@empresa.com",
      passwordLabel: "Senha",
      passwordPlaceholder: "••••••••",
    },
    forgotPassword: "Esqueceu a senha?",
    keepConnected: "Manter conectado",
    submit: "Entrar",
    orContinueWith: "Ou continue com",
    sso: "SSO",
    companyName: "Desbravador",
    description: "Sua plataforma completa para gestão hoteleira.",
  },
} as const;

export default ptBRTools;
