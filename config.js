// ============================================================
//  CONFIGURACIÓN DE LA WEB — solo hay que tocar este archivo
// ============================================================
window.SITE_CONFIG = {
  // Número de WhatsApp con prefijo de país, sin espacios ni "+".
  // Ejemplo: "34600111222"
  whatsapp: "34660468158",

  // Mensaje que aparece ya escrito al abrir WhatsApp
  whatsappMessage: "Hola Ailen, me gustaría hacerte una consulta.",
  // El mismo mensaje para la versión en euskera
  whatsappMessageEu: "Kaixo Ailen, kontsulta bat egin nahiko nizuke.",

  // Días en los que se puede pedir cita en cada consulta (1 = lunes ... 5 = viernes, 6 = sábado)
  // y en qué parte del día: "todo", "mañana" o "tarde". Los demás salen apagados en el calendario.
  // Si cambian, hay que cambiar también el texto de los días en la sección «Consultas».
  diasCita: {
    "Errenteria": { 1: "todo", 5: "todo" },
    "Vitoria-Gasteiz": { 3: "todo", 4: "todo" },
    "Online": { 1: "tarde", 2: "mañana", 5: "todo" }
  },

  // Días sin consulta: festivos de cada año ("mes-día") y vacaciones o días sueltos ("año-mes-día").
  diasCerrados: [
    "01-01", "01-06", "05-01", "08-15", "10-12", "11-01", "12-06", "12-08", "12-25"
  ],

  // Datos para el aviso legal (legal.html). Lo que quede vacío no se muestra.
  nif: "",
  email: "",

  // Enlace de Cal.com del tipo de cita (sin https://cal.com/).
  // Ejemplo: "ailen-garcia/primera-consulta". Vacío = la solicitud de cita se envía por WhatsApp.
  calLink: "",

  // Clave de acceso de Web3Forms (https://web3forms.com) para recibir el formulario por email.
  // Vacía = el formulario se envía por WhatsApp.
  web3formsKey: ""
};
