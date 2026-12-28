export const whatsappUrl = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

export const formatPhone = (phone: string) =>
  phone
    .replace(/\D/g, "")
    .replace(/^51(?=\d{9}$)/, "")
    .replace(/(\d{3})(?=\d)/g, "$1 ");

export const messages = {
  appointment: "Hola, quisiera solicitar una cita en CREARE.",
  info: "Hola, quisiera recibir información de CREARE.",
  costs: "Hola, quisiera consultar los costos de la primera consulta.",
  service: (area: string) => `Hola, quisiera información sobre los servicios de ${area.toLowerCase()}.`,
  specialist: (name: string) => `Hola, quisiera solicitar una cita con ${name}.`,
};
