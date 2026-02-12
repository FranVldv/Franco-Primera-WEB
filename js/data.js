export const profile = {
    firstName: "Franco",
    lastName: "Valdivia",
    role: "Full Stack Developer | TypeScript & NestJS Enthusiast",
    bio: "Desarrollador en formación con enfoque en la precisión técnica. Tras 7 años en el sector de Diagnóstico por Imágenes, aplico mi capacidad analítica y resolución de problemas complejos al desarrollo de software escalable.",
    avatar: null, // Si decides usar foto, pon la ruta aquí
    background: "6 años como Especialista en Resonancia Magnética.",
    skills: [
        { name: "HTML5", icon: "fab fa-html5", color: "#e34c26" },
        { name: "CSS3", icon: "fab fa-css3-alt", color: "#264de4" },
        { name: "JavaScript", icon: "fab fa-js", color: "#f7df1e" },
        { name: "TypeScript", icon: "fas fa-code", color: "#3178c6" },
        { name: "NestJS", icon: "fas fa-server", color: "#e0234e" },
        { name: "Git", icon: "fab fa-git-alt", color: "#f05032" }
    ],
    projects: [
        {
            title: "Portfolio Profesional",
            description: "Arquitectura modular, CSS Variables y manejo de estado para modo oscuro.",
            tech: ["HTML", "CSS", "JS"],
            icon: "fas fa-briefcase",
            link: "https://github.com/FranVldv"
        },
        {
            title: "Sistema Médico (Concept)",
            description: "Esquema de backend para gestión de pacientes y turnos en salud.",
            tech: ["TypeScript", "NestJS"],
            icon: "fas fa-notes-medical",
            link: "https://github.com/FranVldv/medical-api"
        },
        {
            title: "Módulo Self Check-In",
            description: "Motor de lógica para la automatización de ingresos. Gestiona el flujo de estados de un usuario desde la llegada hasta el registro efectivo sin intervención manual.",
            tech: ["JavaScript", "Logic Flow", "State Management"],
            icon: "fas fa-cogs", // Icono de engranajes para denotar procesos de fondo
            link: "https://github.com/FranVldv/universal-orchestrator"
        },
        {
            title: "Algoritmo de Lectura de Tickets",
            description: "Función de procesamiento de strings y filtrado de datos para la extracción de información relevante desde estructuras de tickets digitales.",
            tech: ["JS Vanilla", "Data Parsing", "Regex"],
            icon: "fas fa-terminal", // Icono de terminal para denotar backend
            link: "https://github.com/FranVldv/simple-ai-vision-bridge"
        },
        {
            title: "Engine de Geolocalización",
            description: "Implementación lógica para el consumo de coordenadas geográficas. Manejo de asincronismo y promesas para la obtención de datos de ubicación.",
            tech: ["Promises", "Async/Await", "Web API"],
            icon: "fas fa-microchip", // Icono de microchip para denotar procesamiento
            link: "https://github.com/FranVldv/geo-proximity-finder"
        }

    ],
    social: [
        { name: "GitHub", url: "https://github.com/FranVldv", icon: "fab fa-github", class: "github" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/franco-noel-valdivia-santiva%C3%B1ez-b86425172/", icon: "fab fa-linkedin-in", class: "linkedin" },
        { name: "WhatsApp", url: "https://wa.me/5492615942342", icon: "fab fa-whatsapp", class: "whatsapp" },
        { name: "Gmail", url: "mailto:franconoelvaldivia@gmail.com", icon: "fas fa-envelope", class: "gmail" }
    ]
};
