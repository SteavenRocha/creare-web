import type { Area } from "./types";

const img = (src: string, alt = "") => ({ src: `/images/${src}.webp`, alt });

const payment = {
  title: "Pago y financiamiento",
  text: "Consulta los medios de pago y las opciones de financiamiento vigentes.",
};
const factors = "Te explicamos el costo referencial y qué factores pueden modificarlo.";
const fee = "Te informamos la tarifa vigente y qué incluye antes de tu cita.";
const privacyAnswer =
  "Tu información de salud es confidencial. Antes de compartir tus datos puedes revisar cómo los tratamos en la Política de privacidad.";

export const areas: Area[] = [
  {
    slug: "fertilidad",
    name: "Fertilidad",
    summary:
      "Evaluamos tu caso y te acompañamos con tratamientos y opciones de preservación, según lo que necesites.",
    menuText: "Conoce tus opciones para cuidar tu fertilidad y explorar las posibilidades de la reproducción asistida.",
    highlights: ["Fecundación in vitro (FIV)", "Inseminación", "Preservación"],
    cardImage: img("inicio/area-fertilidad"),
    heroTitle: "Fertilidad y reproducción asistida.",
    heroText:
      "Te ayudamos a comprender tu fertilidad y conocer las alternativas de atención disponibles para ti, con experiencia médica, conocimiento científico y acompañamiento personalizado.",
    heroImage: img("fertilidad/portada"),
    heroCta: "Ver alternativas",
    aboutTitle: "Comprender tu fertilidad es el primer paso.",
    about: [
      {
        title: "¿Qué es la fertilidad?",
        text: "La fertilidad es la capacidad de lograr un embarazo. En ella intervienen diferentes factores relacionados con la edad, la salud y el funcionamiento del sistema reproductivo, tanto femenino como masculino.",
        image: img("fertilidad/que-es-1"),
        tint: "#ebe0e8",
      },
      {
        title: "¿Qué es la reproducción asistida?",
        text: "Es un conjunto de técnicas y procedimientos médicos que ayudan a lograr un embarazo cuando existen dificultades para conseguirlo, considerando las necesidades reproductivas de cada persona.",
        image: img("fertilidad/que-es-2"),
        tint: "#eff7fe",
      },
    ],
    situationsText:
      "Cada historia es diferente. Elige la que más se parezca a la tuya y te mostramos por dónde empezar.",
    situations: [
      { icon: "users", title: "Buscamos un embarazo y aún no llega", text: "Conoce qué se evalúa y qué alternativas existen.", cta: "Ver evaluación", target: "diagnostico" },
      { icon: "user-heart", title: "Quiero ser madre sin pareja", text: "Conversa sobre las opciones disponibles para ti.", cta: "Conocer opciones", target: "tratamientos" },
      { icon: "heart-handshake", title: "Somos una pareja de mujeres", text: "Conversen con nosotros sobre las opciones para formar su familia.", cta: "Conocer opciones", target: "tratamientos" },
      { icon: "snowflake", title: "Quiero preservar mi fertilidad", text: "Infórmate sobre la congelación de óvulos o espermatozoides.", cta: "Conocer opciones", target: "preservacion" },
      { icon: "microscope", title: "Quiero evaluar mi fertilidad masculina", text: "Conoce los estudios que ayudan a entender tu salud reproductiva.", cta: "Ver evaluación", target: "diagnostico" },
      { icon: "compass", title: "No sé por dónde empezar", text: "Mira cómo es la primera consulta, paso a paso.", cta: "Ver primera consulta", target: "primera-consulta" },
    ],
    servicesTitle: "Conoce nuestras alternativas de atención en fertilidad.",
    servicesText:
      "Primero entendemos tu caso. Después, el equipo médico te explica qué alternativas podrían ser adecuadas para ti.",
    groups: [
      {
        id: "diagnostico",
        title: "Evaluación y diagnóstico",
        services: [
          { name: "Evaluación integral", text: "Una primera valoración de tu salud reproductiva.", image: img("fertilidad/evaluacion-integral") },
          { name: "Fertilidad femenina", text: "Evaluación de los factores reproductivos femeninos.", image: img("fertilidad/femenina") },
          { name: "Fertilidad masculina", text: "Evaluación de los factores reproductivos masculinos.", image: img("fertilidad/masculina") },
        ],
      },
      {
        id: "tratamientos",
        title: "Tratamientos de fertilidad",
        services: [
          { name: "Coito dirigido", text: "Planificación del momento fértil.", image: img("fertilidad/coito-dirigido") },
          { name: "Fecundación in vitro (FIV)", text: "Fecundación en un entorno de laboratorio.", image: img("fertilidad/fiv") },
          { name: "Estimulación ovárica", text: "Estimulación y seguimiento ovárico.", image: img("fertilidad/estimulacion") },
          { name: "Inseminación intrauterina", text: "Procedimiento de reproducción asistida.", image: img("fertilidad/inseminacion") },
        ],
      },
      {
        id: "preservacion",
        title: "Preservación de la fertilidad",
        services: [
          { name: "Congelación de óvulos", text: "Preservación de óvulos mediante vitrificación para su posible uso en el futuro.", image: img("fertilidad/ovulos") },
          { name: "Congelación de espermatozoides", text: "Preservación de espermatozoides mediante criopreservación para su posible uso en el futuro.", image: img("fertilidad/espermatozoides") },
        ],
      },
    ],
    studiesTitle: "Estudios y pruebas de fertilidad.",
    studiesText: "Contamos con estudios especializados que ayudan a identificar los factores que pueden influir en tu fertilidad.",
    studies: ["Espermatograma", "Ecografía reproductiva", "Estudios hormonales"],
    chatQuestion: "Hola, quisiera información sobre la primera consulta.",
    trustText: "Unimos preparación académica, experiencia médica y sensibilidad humana para cuidar de tu salud reproductiva.",
    trainingText: "Profesionales con preparación académica en medicina reproductiva y reproducción asistida.",
    costsText: "El costo depende de la evaluación y del tratamiento que necesites. Escríbenos y te orientamos sin compromiso.",
    costs: [{ title: "Primera consulta", text: fee }, { title: "Tratamientos", text: factors }, payment],
    faqs: [
      {
        question: "¿Cuándo debo consultar a un especialista?",
        answer:
          "En general, después de 12 meses de buscar un embarazo sin lograrlo, o de 6 meses si la mujer tiene 35 años o más. Si ya conoces algún factor que pueda afectar tu fertilidad, puedes consultar antes.",
      },
      { question: "¿Puedo ir a la primera consulta sin pareja?" },
      { question: "¿Qué debo llevar a la primera consulta?" },
      { question: "¿Cuál es la diferencia entre inseminación y FIV?" },
      { question: "¿Los tratamientos son dolorosos?" },
      { question: "¿Cómo se protege mi información?", answer: privacyAnswer },
    ],
  },
  {
    slug: "ginecologia",
    name: "Ginecología",
    summary:
      "Cuidamos tu salud ginecológica con controles, prevención y tratamiento, desde tu primera consulta y en cada etapa de tu vida.",
    menuText: "Controles preventivos, diagnóstico y tratamiento para cuidar tu salud en cada etapa.",
    highlights: ["Consulta ginecológica", "Menopausia", "Papanicolaou y VPH"],
    cardImage: img("inicio/area-ginecologia"),
    heroTitle: "Ginecología para cada etapa de tu vida.",
    heroText:
      "Cuidamos tu salud ginecológica con controles preventivos, diagnóstico y tratamiento, en un espacio de confianza donde puedes hablar con tranquilidad.",
    heroImage: img("inicio/area-ginecologia"),
    heroCta: "Ver servicios",
    aboutTitle: "Conocer tu cuerpo es el primer paso para cuidarlo.",
    about: [
      {
        title: "¿Qué es la ginecología?",
        text: "Es la especialidad médica que cuida la salud del sistema reproductivo femenino. Previene, diagnostica y trata condiciones del útero, los ovarios, el cuello uterino y las mamas.",
        image: img("ginecologia/que-es-1"),
        tint: "#f3ece5",
      },
      {
        title: "¿Cuándo acudir al ginecólogo?",
        text: "Acude a tus controles aunque te sientas bien. Consulta también si notas cambios en tu ciclo, dolor pélvico, sangrado fuera de la regla o un flujo distinto al habitual.",
        image: img("ginecologia/que-es-2"),
        tint: "#fae3e3",
      },
    ],
    situationsText:
      "Cada etapa es diferente. Elige la que más se parezca a la tuya y te mostramos por dónde empezar.",
    situations: [
      { icon: "shield-check", title: "Quiero hacerme un chequeo", text: "Conoce qué incluye un control ginecológico preventivo.", cta: "Ver controles", target: "prevencion" },
      { icon: "calendar-heart", title: "Mi regla cambió o es muy dolorosa", text: "Conoce las causas más frecuentes y cómo se evalúan.", cta: "Ver evaluación", target: "diagnostico" },
      { icon: "droplet", title: "Tengo molestias o flujo inusual", text: "Una evaluación ayuda a encontrar la causa y el tratamiento.", cta: "Ver evaluación", target: "diagnostico" },
      { icon: "pill", title: "Busco un método anticonceptivo", text: "Compara tus opciones con orientación médica.", cta: "Conocer opciones", target: "etapas" },
      { icon: "flame", title: "Estoy en la menopausia", text: "Recibe orientación para manejar los cambios de esta etapa.", cta: "Conocer opciones", target: "etapas" },
      { icon: "compass", title: "No sé por dónde empezar", text: "Mira cómo es la primera consulta, paso a paso.", cta: "Ver primera consulta", target: "primera-consulta" },
    ],
    servicesTitle: "Conoce nuestros servicios de atención en ginecología.",
    servicesText:
      "Primero escuchamos tu caso. Después, el equipo médico te explica qué controles o tratamientos podrían ser adecuados para ti.",
    groups: [
      {
        id: "prevencion",
        title: "Prevención y control",
        services: [
          { name: "Consulta ginecológica", text: "Revisión general de tu salud y espacio para resolver tus dudas.", image: img("fertilidad/evaluacion-integral") },
          { name: "Papanicolaou y VPH", text: "Detección temprana de lesiones en el cuello uterino.", image: img("ginecologia/papanicolaou") },
          { name: "Control de mamas", text: "Examen clínico y orientación sobre los estudios según tu edad.", image: img("ginecologia/mamas") },
        ],
      },
      {
        id: "diagnostico",
        title: "Diagnóstico y tratamiento",
        services: [
          { name: "Miomas y quistes ováricos", text: "Evaluación y opciones de manejo.", image: img("fertilidad/femenina") },
          { name: "Endometriosis", text: "Estudio del dolor pélvico y menstrual.", image: img("ginecologia/endometriosis") },
          { name: "Ovario poliquístico (SOP)", text: "Evaluación del ciclo y las hormonas.", image: img("ginecologia/ovario") },
          { name: "Infecciones ginecológicas", text: "Diagnóstico y tratamiento oportuno.", image: img("ginecologia/infecciones") },
        ],
      },
      {
        id: "etapas",
        title: "Salud en cada etapa",
        services: [
          { name: "Métodos anticonceptivos", text: "Orientación para elegir el método adecuado según tu salud y tus planes.", image: img("ginecologia/anticonceptivos") },
          { name: "Climaterio y menopausia", text: "Seguimiento de los síntomas y cuidado de tu salud ósea, hormonal y emocional.", image: img("ginecologia/menopausia") },
        ],
      },
    ],
    studiesTitle: "Estudios y pruebas de ginecología.",
    studiesText: "Estos estudios ayudan a prevenir, detectar y dar seguimiento a las condiciones ginecológicas más frecuentes.",
    studies: ["Ecografía transvaginal", "Colposcopía", "Perfil hormonal"],
    chatQuestion: "Hola, quisiera información sobre la consulta de ginecología.",
    trustText: "Unimos preparación académica, experiencia médica y sensibilidad humana para cuidar de tu salud ginecológica.",
    trainingText: "Profesionales con preparación académica en ginecología y salud de la mujer.",
    costsText: "El costo depende de la consulta y de los estudios que necesites. Escríbenos y te orientamos sin compromiso.",
    costs: [{ title: "Consulta ginecológica", text: fee }, { title: "Estudios y procedimientos", text: factors }, payment],
    faqs: [
      { question: "¿Cada cuánto debo ir al ginecólogo?", answer: "En general, se recomienda un control al año, aunque no tengas molestias. Tu especialista puede indicar otra frecuencia según tu edad, tus antecedentes y tus resultados." },
      { question: "¿Cuándo me hago el Papanicolaou?", answer: "En el Perú se recomienda el Papanicolaou de los 25 a los 29 años y de los 50 a los 64, y la prueba de VPH de los 30 a los 49. Tu especialista te indicará cada cuánto repetirlos." },
      { question: "¿Cómo me preparo para la consulta?", answer: "Anota la fecha de tu última regla, los medicamentos que tomas y tus dudas. Si te harán un Papanicolaou, evita las relaciones sexuales, las duchas vaginales y los óvulos durante las 48 horas previas." },
      { question: "¿Puedo ir si estoy con la regla?", answer: "Sí, puedes acudir a la consulta. Para el Papanicolaou conviene elegir un día sin sangrado. Si el sangrado es abundante o inusual, consulta sin esperar a que termine." },
      { question: "¿Puedo ir acompañada?", answer: "Sí. Puedes venir con alguien de confianza y también pedir un momento a solas con tu especialista." },
      { question: "¿Cómo se protege mi información?", answer: privacyAnswer },
    ],
  },
  {
    slug: "obstetricia",
    name: "Obstetricia",
    summary:
      "Acompañamos tu embarazo con controles médicos y cuidamos tu bienestar y el de tu bebé hasta después del parto.",
    menuText: "Controles, ecografías y acompañamiento desde el inicio del embarazo hasta el posparto.",
    highlights: ["Control prenatal", "Ecografías", "Control posparto"],
    cardImage: img("inicio/area-obstetricia"),
    heroTitle: "Obstetricia para acompañar tu embarazo.",
    heroText:
      "Te acompañamos desde el primer control hasta el posparto, con seguimiento médico, información clara y un trato cercano para ti y tu bebé.",
    heroImage: img("inicio/area-obstetricia"),
    heroCta: "Ver servicios",
    aboutTitle: "Cuidar tu embarazo empieza desde el primer control.",
    about: [
      {
        title: "¿Qué es la obstetricia?",
        text: "Es la especialidad médica que cuida a la madre y al bebé durante el embarazo, el parto y el posparto. Ayuda a prevenir, detectar y atender complicaciones a tiempo.",
        image: img("obstetricia/que-es-1"),
        tint: "#fbe5da",
      },
      {
        title: "¿Cuándo iniciar tus controles?",
        text: "Lo ideal es acudir apenas sepas o sospeches que estás embarazada. En el Perú se recomiendan de seis a ocho atenciones prenatales durante el embarazo.",
        image: img("obstetricia/que-es-2"),
        tint: "#f1f2f5",
      },
    ],
    situationsText:
      "Cada embarazo es diferente. Elige la situación que más se parezca a la tuya y te mostramos por dónde empezar.",
    situations: [
      { icon: "test-pipe", title: "Creo que estoy embarazada", text: "Conoce cómo se confirma y qué pasa en el primer control.", cta: "Ver primer control", target: "control" },
      { icon: "calendar-check", title: "Quiero iniciar mis controles", text: "Mira qué se revisa en cada etapa del embarazo.", cta: "Ver controles", target: "control" },
      { icon: "heartbeat", title: "Mi embarazo es de alto riesgo", text: "Infórmate sobre el seguimiento que puedes necesitar.", cta: "Ver seguimiento", target: "control" },
      { icon: "monitor", title: "Me toca una ecografía", text: "Conoce qué se observa según tus semanas de embarazo.", cta: "Ver ecografías", target: "ecografias" },
      { icon: "home-heart", title: "Quiero preparar mi parto", text: "Conversa sobre tus opciones, tus dudas y tu plan de parto.", cta: "Conocer opciones", target: "parto" },
      { icon: "baby-carriage", title: "Acabo de tener a mi bebé", text: "Recibe orientación para tu recuperación y la lactancia.", cta: "Ver posparto", target: "parto" },
    ],
    servicesTitle: "Conoce nuestros servicios de atención en obstetricia.",
    servicesText:
      "Primero conocemos tu historia. Después, el equipo médico te explica qué controles y estudios corresponden a tu etapa de embarazo.",
    groups: [
      {
        id: "control",
        title: "Control del embarazo",
        services: [
          { name: "Control prenatal", text: "Seguimiento de tu salud y del crecimiento de tu bebé.", image: img("obstetricia/control-prenatal") },
          { name: "Embarazo de alto riesgo", text: "Seguimiento más cercano cuando hay condiciones que lo requieren.", image: img("obstetricia/alto-riesgo") },
          { name: "Nutrición y bienestar", text: "Orientación sobre alimentación, descanso y cuidados diarios.", image: img("obstetricia/bienestar") },
        ],
      },
      {
        id: "ecografias",
        title: "Ecografías por etapa",
        services: [
          { name: "Ecografía inicial", text: "Confirma el embarazo y las semanas.", image: img("obstetricia/eco-inicial") },
          { name: "Ecografía genética", text: "Entre las semanas 11 y 14.", image: img("obstetricia/eco-genetica") },
          { name: "Ecografía morfológica", text: "Entre las semanas 20 y 24.", image: img("obstetricia/eco-morfologica") },
          { name: "Ecografía Doppler", text: "Flujo sanguíneo y bienestar del bebé.", image: img("obstetricia/eco-doppler") },
        ],
      },
      {
        id: "parto",
        title: "Parto y posparto",
        services: [
          { name: "Preparación para el parto", text: "Información sobre las etapas del parto, tus opciones y tu plan de parto.", image: img("obstetricia/parto") },
          { name: "Control posparto", text: "Revisión de tu recuperación y orientación sobre la lactancia.", image: img("obstetricia/posparto") },
        ],
      },
    ],
    studiesTitle: "Estudios y pruebas del embarazo.",
    studiesText: "Estos estudios ayudan a cuidar tu salud y a dar seguimiento al desarrollo de tu bebé en cada trimestre.",
    studies: ["Análisis prenatales", "Tamizaje de glucosa", "Monitoreo fetal"],
    chatQuestion: "Hola, quisiera información sobre el control prenatal.",
    trustText: "Unimos preparación académica, experiencia médica y sensibilidad humana para cuidar de ti y de tu bebé.",
    trainingText: "Profesionales con preparación académica en obstetricia y control del embarazo.",
    costsText: "El costo depende de tus semanas de embarazo y de los controles que necesites. Escríbenos y te orientamos sin compromiso.",
    costs: [{ title: "Control prenatal", text: fee }, { title: "Ecografías y análisis", text: factors }, payment],
    faqs: [
      { question: "¿Qué señales de alarma debo atender?", answer: "Acude de inmediato a emergencias si tienes sangrado, pérdida de líquido, dolor de cabeza intenso, visión borrosa, hinchazón de cara o manos, fiebre, o si tu bebé se mueve menos. No esperes una respuesta por WhatsApp." },
      { question: "¿Cuándo debo tener mi primer control?", answer: "Apenas sepas o sospeches que estás embarazada, de preferencia dentro de las primeras 12 semanas." },
      { question: "¿Cuántos controles necesito?", answer: "Se recomiendan de seis a ocho durante el embarazo. Pueden ser más si tu especialista lo considera necesario." },
      { question: "¿Cuántas ecografías debo hacerme?", answer: "El Ministerio de Salud recomienda al menos tres: una al inicio, otra cerca de la mitad del embarazo y otra hacia las semanas 34 a 37. Tu especialista puede indicar más." },
      { question: "¿Qué debo llevar al primer control?", answer: "Lleva tu documento de identidad, tus análisis o ecografías previas, la fecha de tu última regla y la lista de medicamentos que tomas." },
      { question: "¿Cómo se protege mi información?", answer: privacyAnswer },
    ],
  },
];
