const esESTools = {
  header: {
    searchPlaceholder: "Buscar servicio...",
  },
  page: {
    defaultTitle: "Desbravador Web System",
    selectServicePrompt: "Seleccione un registro en el campo de búsqueda para abrir la pantalla deseada.",
    selectCompanyPrompt: "Seleccione la empresa para realizar las solicitudes al backend.",
    toolTitle: {
      login: "Iniciar Sesión",
      app45: "FrontWeb 4.5",
      config: "Configuración de Usuario",
      relatorios: "Gestor de Reportes",
      integracoes: "Integraciones",
      reservas: "Reservas en Línea",
    },
    welcomeMessage: "Bienvenido, {{email}}!",
    invalidCredentials: "Login o contraseña inválidos.",
  },
  appSearch: {
    title: "Servicios disponibles",
    currentSelection: "Selección actual: {{selected}}",
    noSelection: "Ningún servicio seleccionado",
    emptyResult: "No se encontró ningún servicio para esta búsqueda.",
    comingSoon: "Próximamente",
    tree: {
      records: "Registros",
      infrastructure: "Infraestructura",
      floor: "Piso",
      uh: "UH",
      apartment: "Apartamento",
      queries: "Consultas",
      reservations: "Reservas",
      guests: "Huéspedes",
      reports: "Reportes",
      occupancy: "Ocupación",
      averageDailyRate: "Tarifa media diaria",
      maps: "Mapas",
      reservationMap: "Mapa de reservas",
      apartmentMap: "Mapa de apartamentos",
    },
  },
  appDashboard: {
    badge: "Espacio de trabajo",
    title: "Centro de Herramientas",
    subtitle:
      "Este dashboard inicial organiza los módulos principales y acelera el acceso a los servicios operativos.",
    selectCompanyHint: "Selecciona una empresa para habilitar los accesos rápidos de App 4.5.",
    metrics: {
      available: "Servicios disponibles",
      planned: "En planificación",
      total: "Total de servicios",
    },
    tools: {
      title: "Herramientas",
      description: {
        app45: "Registros principales y operación diaria.",
        reservas: "Gestión del flujo de reservas en línea.",
        config: "Preferencias y ajustes de la cuenta.",
        relatorios: "Reportes e indicadores operativos.",
        integracoes: "Conexiones con servicios externos.",
      },
    },
    quickAccess: {
      title: "Acceso rápido de App 4.5",
      open: "Abrir",
      description: {
        floor: "Gestiona pisos y estructura física.",
        uh: "Crea y mantiene unidades habitacionales.",
        coin: "Define monedas y parámetros monetarios.",
      },
    },
  },
  sidebar: {
    quickNav: "Navegación Rápida",
    backToDashboard: "Volver al Dashboard",
    backToDashboardHint: "Regresa a la vista inicial con un clic.",
    tools: "Herramientas",
  },
  login: {
    title: "Bienvenido",
    subtitle:
      "Accede a tu cuenta en Desbravador Web System para gestionar tus soluciones hoteleras de forma eficiente e innovadora.",
    fields: {
      emailLabel: "Correo",
      emailPlaceholder: "nombre@empresa.com",
      passwordLabel: "Contraseña",
      passwordPlaceholder: "••••••••",
    },
    forgotPassword: "¿Olvidaste tu contraseña?",
    keepConnected: "Mantener sesión iniciada",
    submit: "Iniciar sesión",
    orContinueWith: "O continúa con",
    sso: "SSO",
    companyName: "Desbravador",
    description: "Tu plataforma completa para la gestión hotelera.",
  },
} as const;

export default esESTools;
