const esESCommon = {
  app: {
    name: "Desbravador Web System",
  },
  actions: {
    search: "Buscar...",
    close: "Cerrar",
    save: "Guardar",
    cancel: "Cancelar",
  },
  status: {
    connected: "Conectado",
    disconnected: "Sin conexión",
  },
  notifications: {
    empty: "Sin notificaciones",
    dismiss: "Descartar notificación",
  },
  errors: {
    tokenError: "Token error"
  }
} as const;

export default esESCommon;
