import styles from "./Footer.module.css";

const practiceLinks = [
    { label: "Derecho Penal", href: "#practice" },
    { label: "Derecho Civil", href: "#practice" },
    { label: "Derecho Laboral", href: "#practice" },
    { label: "Derecho Familiar", href: "#practice" },
    { label: "Derecho Comercial", href: "#practice" },
    { label: "Derecho Inmobiliario", href: "#practice" },
];

const companyLinks = [
    { label: "Sobre Nosotros", href: "#about" },
    { label: "Nuestro Equipo", href: "#about" },
    { label: "Testimonios", href: "#testimonials" },
    { label: "Blog", href: "#" },
    { label: "Carreras", href: "#" },
];

const supportLinks = [
    { label: "Contacto", href: "#contact" },
    { label: "Preguntas Frecuentes", href: "#" },
    { label: "Agenda una Cita", href: "#contact" },
    { label: "Política de Privacidad", href: "#" },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerInner}>
                <div className={styles.footerTop}>
                    <div className={styles.footerBrand}>
                        <div className={styles.footerLogo}>
                            <span className={styles.footerLogoIcon}>J</span>
                            Jiménez <span className={styles.footerLogoAmp}>&</span> Asociados
                        </div>
                        <p className={styles.footerDesc}>
                            Más de 20 años defendiendo los derechos de nuestros clientes con
                            excelencia, ética y compromiso inquebrantable.
                        </p>
                        <div className={styles.footerSocials}>
                            <a href="#" className={styles.footerSocial} aria-label="Facebook">
                                f
                            </a>
                            <a href="#" className={styles.footerSocial} aria-label="Twitter">
                                𝕏
                            </a>
                            <a href="#" className={styles.footerSocial} aria-label="LinkedIn">
                                in
                            </a>
                            <a href="#" className={styles.footerSocial} aria-label="Instagram">
                                📷
                            </a>
                        </div>
                    </div>

                    <div className={styles.footerColumn}>
                        <h4>Áreas de Práctica</h4>
                        {practiceLinks.map((link, i) => (
                            <a key={i} href={link.href} className={styles.footerLink}>
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className={styles.footerColumn}>
                        <h4>Empresa</h4>
                        {companyLinks.map((link, i) => (
                            <a key={i} href={link.href} className={styles.footerLink}>
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className={styles.footerColumn}>
                        <h4>Soporte</h4>
                        {supportLinks.map((link, i) => (
                            <a key={i} href={link.href} className={styles.footerLink}>
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p className={styles.footerCopyright}>
                        © 2026 Jiménez & Asociados. Todos los derechos reservados.
                    </p>
                    <div className={styles.footerBottomLinks}>
                        <a href="#" className={styles.footerBottomLink}>
                            Términos de Servicio
                        </a>
                        <a href="#" className={styles.footerBottomLink}>
                            Política de Privacidad
                        </a>
                        <a href="#" className={styles.footerBottomLink}>
                            Cookies
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
