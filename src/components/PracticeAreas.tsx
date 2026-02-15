import styles from "./PracticeAreas.module.css";

const areas = [
    {
        icon: "⚖️",
        title: "Derecho Penal",
        description:
            "Defensa penal efectiva en todo tipo de delitos. Protegemos su libertad y sus derechos con estrategias legales sólidas.",
    },
    {
        icon: "📜",
        title: "Derecho Civil",
        description:
            "Contratos, obligaciones, responsabilidad civil y resolución de conflictos patrimoniales con enfoque práctico.",
    },
    {
        icon: "👔",
        title: "Derecho Laboral",
        description:
            "Representación en despidos, prestaciones, acoso laboral y negociaciones colectivas para trabajadores y empresas.",
    },
    {
        icon: "👨‍👩‍👧‍👦",
        title: "Derecho Familiar",
        description:
            "Divorcios, custodia, pensiones alimenticias y adopciones. Protegemos el bienestar de su familia.",
    },
    {
        icon: "🏢",
        title: "Derecho Comercial",
        description:
            "Constitución de empresas, fusiones, adquisiciones y resolución de disputas comerciales complejas.",
    },
    {
        icon: "🏠",
        title: "Derecho Inmobiliario",
        description:
            "Compraventa de inmuebles, contratos de arrendamiento, desalojos y regularización de propiedades.",
    },
];

export default function PracticeAreas() {
    return (
        <section id="practice" className={`section ${styles.practice}`}>
            <div className={styles.practiceBg}></div>
            <div className="sectionInner">
                <div className="sectionHeader">
                    <span className="sectionLabel">Áreas de Práctica</span>
                    <h2 className="sectionTitle">Soluciones legales integrales</h2>
                    <div className="goldLine goldLineCenter"></div>
                    <p className="sectionSubtitle">
                        Cubrimos todas las áreas del derecho para brindarle una
                        representación completa y especializada en su caso.
                    </p>
                </div>

                <div className={styles.practiceGrid}>
                    {areas.map((area, i) => (
                        <div key={i} className={`glassCard ${styles.practiceCard}`}>
                            <div className={styles.practiceIcon}>{area.icon}</div>
                            <h3 className={styles.practiceTitle}>{area.title}</h3>
                            <p className={styles.practiceDesc}>{area.description}</p>
                            <span className={styles.practiceLink}>
                                Más información →
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
