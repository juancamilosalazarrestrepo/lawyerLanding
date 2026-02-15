import styles from "./WhyUs.module.css";

const benefits = [
    {
        icon: "🏆",
        title: "Resultados Comprobados",
        description:
            "Más de 500 casos exitosos respaldan nuestra trayectoria de excelencia y compromiso.",
    },
    {
        icon: "🔒",
        title: "Confidencialidad Total",
        description:
            "Su información está protegida. Garantizamos absoluta discreción en cada caso.",
    },
    {
        icon: "💡",
        title: "Estrategia Innovadora",
        description:
            "Combinamos experiencia tradicional con enfoques modernos para soluciones efectivas.",
    },
    {
        icon: "🕐",
        title: "Disponibilidad 24/7",
        description:
            "Estamos disponibles cuando nos necesite. Atención inmediata en situaciones urgentes.",
    },
];

export default function WhyUs() {
    return (
        <section id="whyus" className={`section ${styles.whyus}`}>
            <div className={styles.whyusBg}></div>
            <div className="sectionInner">
                <div className="sectionHeader">
                    <span className="sectionLabel">¿Por Qué Elegirnos?</span>
                    <h2 className="sectionTitle">La diferencia de trabajar con expertos</h2>
                    <div className="goldLine goldLineCenter"></div>
                    <p className="sectionSubtitle">
                        Nos distinguimos por nuestro compromiso con la excelencia y la
                        satisfacción de nuestros clientes.
                    </p>
                </div>

                <div className={styles.whyusGrid}>
                    {benefits.map((b, i) => (
                        <div key={i} className={`glassCard ${styles.whyusCard}`}>
                            <div className={styles.whyusIcon}>{b.icon}</div>
                            <h3 className={styles.whyusTitle}>{b.title}</h3>
                            <p className={styles.whyusDesc}>{b.description}</p>
                        </div>
                    ))}
                </div>

                <div className={styles.whyusCta}>
                    <div className={styles.whyusCtaText}>
                        <h3>¿Necesita asesoría legal urgente?</h3>
                        <p>Contáctenos ahora y reciba una consulta gratuita sin compromisos.</p>
                    </div>
                    <a href="#contact" className="btnPrimary">
                        <span>Contactar Ahora</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
