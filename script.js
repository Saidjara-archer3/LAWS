const translations = {
    en: {
        nav_overview: "Overview", nav_concepts: "Concepts", nav_cases: "Case Studies",
        hero_title: "Lethal Autonomous <br>Weapons Systems",
        hero_desc: "An in-depth analysis of AI integration in military defense and the profound ethical boundaries of automated conflict.",
        hero_img_alt: "Advanced military AI interface",
        btn_start: "Start Research",
        legend_title: "Understanding LAWS",
        legend_subtitle: "The technological and legal framework defining the future of automated defense.",
        leg1_h: "What are they?", leg1_b: "LAWS are weapon systems that can select and engage targets without human intervention.",
        leg2_h: "Sensors & Logic", leg2_b: "They use algorithms and sensors (LIDAR, AI-vision) to distinguish between combatants and civilians in real-time.",
        leg3_h: "Legal Status", leg3_b: "Currently, there is no international treaty banning them, but over 30 nations seek a preemptive ban.",
        case_title: "Field Documentation", case_desc: "Analyzing current deployments of autonomous technology.",
        card1_title: "The Kargu-2 Incident", card1_text: "Exploring the 2020 Libya conflict where autonomous munitions identified targets without human intervention.",
        card2_title: "SGR-A1 Systems", card2_text: "Review of stationary sentry technology used for perimeter defense and sensor-to-shooter cycles.",
        rev_title: "Literature Review", rev_content: "Current research focuses on 'Meaningful Human Control'. Experts argue delegating lethal force to algorithms creates a legal vacuum.",
        contra_title: "Ethical Controversies",
        c1_h: "Accountability Gap", c1_b: "International law lacks a framework to prosecute programmers for crimes committed by autonomous systems.",
        c2_h: "Dehumanization", c2_b: "Reducing decisions of life or death to algorithms removes human empathy from the battlefield.",
        footer_text: "© 2026 LAWS Research Project | Developed in Caracas, Venezuela"
    },
    es: {
        nav_overview: "Resumen", nav_concepts: "Conceptos", nav_cases: "Casos de Estudio",
        hero_title: "Sistemas de Armas <br>Autónomas Letales",
        hero_desc: "Un análisis profundo de la integración de la IA en la defensa militar y los profundos límites éticos del conflicto automatizado.",
        hero_img_alt: "Interfaz de IA militar avanzada",
        btn_start: "Iniciar Investigación",
        legend_title: "Entendiendo las LAWS",
        legend_subtitle: "El marco tecnológico y legal que define el futuro de la defensa automatizada.",
        leg1_h: "¿Qué son?", leg1_b: "Las LAWS son sistemas de armas que pueden seleccionar y atacar objetivos sin intervención humana.",
        leg2_h: "Sensores y Lógica", leg2_b: "Utilizan algoritmos y sensores (LIDAR, visión por IA) para distinguir entre combatientes y civiles en tiempo real.",
        leg3_h: "Estatus Legal", leg3_b: "Actualmente no hay un tratado que las prohíba, pero más de 30 naciones buscan una prohibición preventiva.",
        case_title: "Documentación de Campo", case_desc: "Analizando despliegues actuales de tecnología autónoma.",
        card1_title: "El Incidente Kargu-2", card1_text: "Explorando el conflicto de Libia en 2020, donde municiones autónomas identificaron objetivos sin intervención humana.",
        card2_title: "Sistemas SGR-A1", card2_text: "Revisión de la tecnología de centinelas fijos utilizada para defensa de perímetros y ciclos de disparo.",
        rev_title: "Revisión Bibliográfica", rev_content: "La investigación actual se centra en el 'Control Humano Significativo'. Expertos afirman que delegar fuerza letal crea un vacío legal.",
        contra_title: "Controversias Éticas",
        c1_h: "Brecha de Responsabilidad", c1_b: "El derecho internacional carece de un marco para procesar programadores por crímenes cometidos por sistemas autónomos.",
        c2_h: "Deshumanización", c2_b: "Reducir decisiones de vida o muerte a algoritmos elimina la empatía humana del campo de batalla.",
        footer_text: "© 2026 Proyecto de Investigación LAWS | Desarrollado en Caracas, Venezuela"
    }
};

function changeLanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });
    document.querySelectorAll('[data-key-alt]').forEach(el => {
        const key = el.getAttribute('data-key-alt');
        if (translations[lang][key]) el.setAttribute('alt', translations[lang][key]);
    });
    localStorage.setItem('preferredLang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLang') || 'en';
    changeLanguage(savedLang);

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('reveal-visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
});