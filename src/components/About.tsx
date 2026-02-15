import Image from "next/image";
import styles from "./About.module.css";

const features = [
    { icon: "🏛️", text: "Atención personalizada a cada caso" },
    { icon: "📋", text: "Estrategia legal clara y transparente" },
    { icon: "🤝", text: "Compromiso con resultados exitosos" },
    { icon: "💼", text: "Equipo multidisciplinario de expertos" },
];

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className={styles.aboutBg}></div>
            <div className={`sectionInner ${styles.aboutGrid}`}>
                <div className={styles.aboutImageWrapper}>
                    <div className={styles.aboutImage}>
                        <Image
                            src="/lawyer.jpg"
                            alt="Abogado principal de García & Asociados"
                            fill
                            style={{ objectFit: "cover", objectPosition: "top" }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                            priority
                        />
                    </div>
                    <div className={styles.aboutImageBorder}></div>
                    <div className={styles.aboutBadge}>
                        <span className={styles.aboutBadgeNumber}>20+</span>
                        <span className={styles.aboutBadgeLabel}>Años</span>
                    </div>
                </div>

                <div className={styles.aboutContent}>
                    <span className="sectionLabel">Sobre Nosotros</span>
                    <h2 className="sectionTitle">
                        Un legado de justicia y confianza
                    </h2>
                    <div className="goldLine"></div>
                    <p className={styles.aboutText}>
                        En <strong>Jiménez & Asociados</strong> hemos construido una
                        reputación sólida basada en la excelencia jurídica, la ética
                        profesional y un compromiso inquebrantable con nuestros clientes.
                        Desde nuestra fundación, hemos representado exitosamente a cientos
                        de clientes en los casos más complejos.
                    </p>
                    <p className={styles.aboutText}>
                        Nuestro equipo de abogados altamente calificados combina
                        conocimiento profundo del derecho con una visión estratégica
                        innovadora para ofrecer soluciones legales efectivas y
                        personalizadas.
                    </p>

                    <div className={styles.aboutFeatures}>
                        {features.map((feat, i) => (
                            <div key={i} className={styles.aboutFeature}>
                                <span className={styles.aboutFeatureIcon}>{feat.icon}</span>
                                <span>{feat.text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
