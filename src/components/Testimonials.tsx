import styles from "./Testimonials.module.css";

const testimonials = [
    {
        stars: 5,
        quote:
            "Gracias a Jiménez & Asociados recuperé la custodia de mis hijos. Su equipo fue profesional, empático y siempre estuvo disponible para resolver mis dudas. Los recomiendo ampliamente.",
        name: "María Elena Rodríguez",
        role: "Caso de Derecho Familiar",
        avatar: "👩",
    },
    {
        stars: 5,
        quote:
            "Excelente servicio. Me ayudaron con un caso laboral complejo y lograron un acuerdo mucho mejor de lo que esperaba. Su conocimiento y dedicación son excepcionales.",
        name: "Carlos Mendoza",
        role: "Caso de Derecho Laboral",
        avatar: "👨",
    },
    {
        stars: 5,
        quote:
            "Contraté sus servicios para la constitución de mi empresa y el proceso fue impecable. Muy claros en cada paso y siempre pendientes de proteger mis intereses.",
        name: "Ana Lucía Vargas",
        role: "Caso de Derecho Comercial",
        avatar: "👩‍💼",
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className={`section ${styles.testimonials}`}>
            <div className={styles.testimonialsBg}></div>
            <div className="sectionInner">
                <div className="sectionHeader">
                    <span className="sectionLabel">Testimonios</span>
                    <h2 className="sectionTitle">Lo que dicen nuestros clientes</h2>
                    <div className="goldLine goldLineCenter"></div>
                    <p className="sectionSubtitle">
                        La satisfacción de nuestros clientes es nuestro mayor logro. Su
                        confianza nos impulsa a dar siempre lo mejor.
                    </p>
                </div>

                <div className={styles.testimonialsGrid}>
                    {testimonials.map((t, i) => (
                        <div key={i} className={`glassCard ${styles.testimonialCard}`}>
                            <div className={styles.testimonialStars}>
                                {Array.from({ length: t.stars }).map((_, j) => (
                                    <span key={j}>★</span>
                                ))}
                            </div>
                            <p className={styles.testimonialQuote}>{t.quote}</p>
                            <div className={styles.testimonialAuthor}>
                                <div className={styles.testimonialAvatar}>{t.avatar}</div>
                                <div>
                                    <div className={styles.testimonialName}>{t.name}</div>
                                    <div className={styles.testimonialRole}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
