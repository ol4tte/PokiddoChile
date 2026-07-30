/**
 * INTERNATIONALIZATION (i18n) ENGINE
 * Languages: Spanish (ES), English (EN), Simplified Chinese (ZH)
 */

export const translations = {
  es: {
    // Nav & Common
    appTitle: "Pokiddo Play Park Buin",
    adminTitle: "Panel de Control Pokiddo Buin",
    welcomeUser: "Hola",
    logout: "Cerrar sesión",
    langSelect: "Idioma",
    exportCsv: "Exportar CSV",
    newReservation: "Nueva Reserva",
    
    // Sidebar
    navSummary: "Resumen",
    navCalReservations: "Calendario Reservas",
    navAllReservations: "Todas las Reservas",
    navWorkers: "Trabajadores",
    navShiftCal: "Calendario de Turnos",
    navCMS: "CMS & Productos",
    navApprovals: "Aprobación Usuarios",
    navStock: "Stock & Proveedores",
    navBitacora: "Bitácora / Debriefing",

    // Safety & Weather
    safetyAlertsTitle: "Panel de Seguridad & Condición Meteorológica",
    technicalStop: "Parada Técnica",
    weatherAlert: "Alerta Meteorológica (Tormenta / Calor)",
    incidentReport: "Incidente Reportado",
    triggerEmergency: "🚨 Lanza Alerta de Emergencia",

    // Shifts 5x2
    shiftMatrixTitle: "Matriz de Rotación de Turnos (Régimen 5x2)",
    shiftRuleNote: "Estricto cumplimiento: 8 hrs diarias + 1 hr de colación. 5 días trabajados por 2 días de descanso.",
    conflictDetected: "⚠️ Conflicto detectado: El trabajador no cumple con 5 días trabajados y 2 de descanso o tiene solapamiento.",
    noConflict: "✅ Todos los turnos cumplen con la norma 5x2 de 8 horas + colación.",

    // Chilean Calendar & Reservations
    reservationCalTitle: "Calendario de Reservas",
    statusPending: "Pendiente (Solicitud)",
    statusReserved: "Reservado (50% Abono)",
    statusConfirmed: "Confirmado (100% Pagado)",
    statusSaturday: "Sábado",
    statusHoliday: "Feriado Chile",

    // Bitacora
    bitacoraTitle: "Formulario de Debriefing / Bitácora del Supervisor",
    saveNotes: "Guardar Bitácora del Turno",
  },
  en: {
    appTitle: "Pokiddo Play Park Buin",
    adminTitle: "Pokiddo Buin Control Panel",
    welcomeUser: "Hello",
    logout: "Log out",
    langSelect: "Language",
    exportCsv: "Export CSV",
    newReservation: "New Reservation",

    navSummary: "Overview",
    navCalReservations: "Reservation Calendar",
    navAllReservations: "All Reservations",
    navWorkers: "Workers",
    navShiftCal: "Shift Calendar",
    navCMS: "CMS & Products",
    navApprovals: "User Approvals",
    navStock: "Stock & Suppliers",
    navBitacora: "Shift Debriefing Log",

    safetyAlertsTitle: "Safety Panel & Weather Conditions",
    technicalStop: "Technical Stop",
    weatherAlert: "Weather Alert (Thunderstorm / Extreme Heat)",
    incidentReport: "Reported Incident",
    triggerEmergency: "🚨 Trigger Emergency Alert",

    shiftMatrixTitle: "Shift Rotation Matrix (5x2 Rule)",
    shiftRuleNote: "Strict rule: 8 hours work + 1 hour lunch break. 5 days worked by 2 days off.",
    conflictDetected: "⚠️ Conflict detected: Worker does not satisfy 5x2 rule or has schedule collision.",
    noConflict: "✅ All schedules satisfy the 5x2 rule (8 hrs + lunch).",

    reservationCalTitle: "Reservations Calendar",
    statusPending: "Pending Request",
    statusReserved: "Reserved (50% Deposit)",
    statusConfirmed: "Confirmed (100% Paid)",
    statusSaturday: "Saturday",
    statusHoliday: "Chilean Holiday",

    bitacoraTitle: "Supervisor Shift Debriefing Form",
    saveNotes: "Save Shift Log",
  },
  zh: {
    appTitle: "Pokiddo 游乐园 Buin",
    adminTitle: "Pokiddo Buin 控制面板",
    welcomeUser: "您好",
    logout: "退出登录",
    langSelect: "语言",
    exportCsv: "导出 CSV",
    newReservation: "新建预订",

    navSummary: "概览",
    navCalReservations: "预订日历",
    navAllReservations: "所有预订",
    navWorkers: "员工管理",
    navShiftCal: "排班日历",
    navCMS: "内容与产品管理",
    navApprovals: "用户审批",
    navStock: "库存与供应商",
    navBitacora: "班次交接日志",

    safetyAlertsTitle: "安全面板与天气状况",
    technicalStop: "技术停运",
    weatherAlert: "极端天气警报（雷暴/高温）",
    incidentReport: "事故报告",
    triggerEmergency: "🚨 触发紧急警报",

    shiftMatrixTitle: "班次轮换矩阵 (5x2 规则)",
    shiftRuleNote: "严格规则：每日工作 8 小时 + 1 小时午餐休息。工作 5 天，休息 2 天。",
    conflictDetected: "⚠️ 发现冲突：员工不符合 5x2 规则或时间重叠。",
    noConflict: "✅ 所有班次均符合 8小时+午休的 5x2 规则。",

    reservationCalTitle: "预订日历",
    statusPending: "待处理",
    statusReserved: "已预订 (50% 定金)",
    statusConfirmed: "已确认 (100% 全款)",
    statusSaturday: "周六",
    statusHoliday: "智利法定节假日",

    bitacoraTitle: "主管班次总结与交接表",
    saveNotes: "保存班次日志",
  }
};

let currentLang = localStorage.getItem("pokiddo_lang") || "es";

export function setLanguage(lang) {
  if (translations[lang]) {
    currentLang = lang;
    localStorage.setItem("pokiddo_lang", lang);
  }
}

export function getLanguage() {
  return currentLang;
}

export function t(key) {
  return translations[currentLang]?.[key] || translations["es"][key] || key;
}
