export const SITE = {
  brandName: "InnovaWeb",
  brandInitials: "IW",
  brandTagline: "Desarrollo Web & Sistemas",
  title: "Desarrollo Web & Sistemas a Medida",
  degree: "Tecnólogo en Análisis y Desarrollo de Software",
  location: "Barranquilla, Colombia",
  email: "estuardovilladiego3@gmail.com",
  phone: "3205053434",
  phoneFormatted: "+57 320 505 3434",
  whatsappNumber: "573205053434",
  whatsappMessage:
    "Hola, vi su página web y me gustaría recibir una cotización.",
  url: "https://innovaweb-alpha.vercel.app",
} as const;

export const TEACHING = {
  title: "Clases de Bases de Datos",
  summary:
    "Impartimos curso de bases de datos abierto a cualquier persona que quiera aprender.",
  description:
    "Impartimos diseño de bases de datos, consultas SQL, funciones, procedimientos almacenados, triggers, vistas y normalización — incluyendo los temas y ejercicios del programa ADSO. Ideal para estudiantes, profesionales o quienes quieran empezar desde cero.",
  topics: [
    "Diseño y modelado ER",
    "Consultas SQL",
    "Funciones y procedimientos",
    "Triggers y vistas",
    "MySQL y SQL Server",
    "Normalización",
  ],
} as const;

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const SERVICES = [
  {
    title: "Páginas Web Corporativas",
    description:
      "Sitios profesionales que transmiten confianza y reflejan la identidad de tu marca.",
    icon: "building",
  },
  {
    title: "Tiendas Online",
    description:
      "Ecommerce completo con catálogo, carrito y pagos para vender las 24 horas.",
    icon: "cart",
  },
  {
    title: "Sistemas Administrativos",
    description:
      "Software a medida para gestionar inventarios, ventas, clientes y reportes.",
    icon: "database",
  },
  {
    title: "Landing Pages",
    description:
      "Páginas de alta conversión diseñadas para captar leads y generar ventas.",
    icon: "rocket",
  },
  {
    title: "Integración de APIs",
    description:
      "Conexión con servicios externos, pasarelas de pago y herramientas de terceros.",
    icon: "api",
  },
  {
    title: "Bases de Datos SQL",
    description:
      "Diseño, optimización y administración de MySQL y SQL Server.",
    icon: "sql",
  },
  {
    title: "Mantenimiento Web",
    description:
      "Actualizaciones, correcciones y mejoras continuas para tu sitio o sistema.",
    icon: "wrench",
  },
  {
    title: "Optimización y Soporte",
    description:
      "Mejora de rendimiento, SEO técnico y soporte post-lanzamiento.",
    icon: "speed",
  },
  {
    title: "Clases de Bases de Datos",
    description:
      "Curso abierto para cualquier persona: SQL, funciones, procedimientos almacenados, triggers, vistas y normalización.",
    icon: "sql",
  },
] as const;

export const TECHNOLOGIES = [
  { name: "Next.js", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "C#", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "SQL Server", category: "Database" },
  { name: "GitHub", category: "Tools" },
  { name: "Vercel", category: "Tools" },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Reunión",
    description:
      "Conversamos sobre tu proyecto, objetivos y necesidades para entender tu visión.",
  },
  {
    step: "02",
    title: "Diseño",
    description:
      "Defino la estructura, interfaz y experiencia de usuario antes de escribir código.",
  },
  {
    step: "03",
    title: "Desarrollo",
    description:
      "Construyo tu solución con código limpio, escalable y las mejores prácticas.",
  },
  {
    step: "04",
    title: "Entrega",
    description:
      "Lanzamos tu proyecto, verificamos que todo funcione y te capacito en el uso.",
  },
  {
    step: "05",
    title: "Soporte",
    description:
      "Acompañamiento continuo, ajustes y mantenimiento para que crezcas sin preocupaciones.",
  },
] as const;

export const BENEFITS = [
  {
    title: "Diseño moderno",
    description: "Interfaces elegantes que destacan frente a la competencia.",
  },
  {
    title: "Adaptado a móviles",
    description: "Experiencia perfecta en celulares, tablets y escritorio.",
  },
  {
    title: "Optimización SEO",
    description: "Estructura y metadata pensadas para posicionarte en Google.",
  },
  {
    title: "Carga rápida",
    description: "Rendimiento optimizado para retener visitantes y convertir.",
  },
  {
    title: "Código escalable",
    description: "Arquitectura sólida que crece junto con tu negocio.",
  },
  {
    title: "Soporte continuo",
    description: "Estoy disponible para resolver dudas y hacer mejoras.",
  },
] as const;

export const PROJECTS = [
  {
    title: "Tienda de Perfumes BYGD",
    description:
      "Ecommerce completo con catálogo de productos, diseño elegante y experiencia de compra optimizada.",
    url: "https://tienda-perfumes-bygd.vercel.app",
    tags: ["Next.js", "Ecommerce", "Vercel"],
    type: "Tienda Online",
  },
] as const;

export const SPECIALTIES = [
  {
    title: "Desarrollo Web",
    description:
      "Sitios corporativos, landing pages y tiendas online con tecnologías modernas como Next.js y React.",
  },
  {
    title: "Bases de Datos",
    description:
      "Diseño e implementación de MySQL y SQL Server. También doy clases de bases de datos abiertas a cualquier persona, con temas del programa ADSO.",
  },
  {
    title: "APIs",
    description:
      "Integración de servicios externos, pasarelas de pago y automatización de flujos de datos.",
  },
  {
    title: "Sistemas Empresariales",
    description:
      "Software administrativo personalizado para optimizar procesos internos y mejorar la productividad.",
  },
] as const;
