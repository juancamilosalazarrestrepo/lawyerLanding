import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section id="hero" className={styles.hero}>
            <div className={styles.heroBg}>
                <div className={styles.heroBgImage}></div>
                <div className={styles.heroBgOverlay}></div>
            </div>
            <div className={styles.heroGrid}></div>
            <div className={styles.heroDecorLeft}></div>
            <div className={styles.heroDecorRight}></div>

            <div className={styles.heroContent}>
                <div className={styles.heroLabel}>⚖️ Más de 20 años de experiencia</div>

                <h1 className={styles.heroTitle}>
                    Defendemos sus{" "}
                    <span className={styles.heroTitleGold}>derechos</span> con excelencia
                    y compromiso
                </h1>

                <p className={styles.heroDescription}>
                    Somos un bufete de abogados comprometido con la justicia. Ofrecemos
                    asesoría legal integral y representación de primer nivel para
                    proteger lo que más le importa.
                </p>

                <div className={styles.heroButtons}>
                    <a href="#contact" className="btnPrimary">
                        <span>Agendar Consulta Gratuita</span>
                    </a>
                    <a href="#practice" className="btnSecondary">
                        Nuestras Áreas
                    </a>
                </div>

                <div className={styles.heroStats}>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>500+</div>
                        <div className={styles.statLabel}>Casos Ganados</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>20+</div>
                        <div className={styles.statLabel}>Años de Experiencia</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>98%</div>
                        <div className={styles.statLabel}>Satisfacción</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>50+</div>
                        <div className={styles.statLabel}>Profesionales</div>
                    </div>
                </div>
            </div>

            <div className={styles.scrollIndicator}>
                <span>Scroll</span>
                <div className={styles.scrollLine}></div>
            </div>
        </section>
    );
}
