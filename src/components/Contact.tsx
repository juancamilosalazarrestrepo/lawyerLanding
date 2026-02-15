"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

const contactInfo = [
    {
        icon: "📍",
        label: "Dirección",
        value: "Calle Principal #123, Torre Legal, Piso 8, Bogotá",
    },
    {
        icon: "📞",
        label: "Teléfono",
        value: "+57 (601) 555-0123",
    },
    {
        icon: "✉️",
        label: "Email",
        value: "contacto@garciaasociados.com",
    },
    {
        icon: "💬",
        label: "WhatsApp",
        value: "+57 300 555 0123",
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Sin backend por el momento
        alert("¡Gracias por contactarnos! Le responderemos pronto.");
    };

    return (
        <section id="contact" className={`section ${styles.contact}`}>
            <div className={styles.contactBg}></div>
            <div className="sectionInner">
                <div className="sectionHeader">
                    <span className="sectionLabel">Contacto</span>
                    <h2 className="sectionTitle">Hablemos de su caso</h2>
                    <div className="goldLine goldLineCenter"></div>
                    <p className="sectionSubtitle">
                        Primera consulta gratuita. Cuéntenos su situación y le
                        orientaremos sobre la mejor estrategia legal.
                    </p>
                </div>

                <div className={styles.contactGrid}>
                    <div className={styles.contactInfo}>
                        {contactInfo.map((info, i) => (
                            <div key={i} className={styles.contactInfoItem}>
                                <div className={styles.contactInfoIcon}>{info.icon}</div>
                                <div>
                                    <div className={styles.contactInfoLabel}>{info.label}</div>
                                    <div className={styles.contactInfoValue}>{info.value}</div>
                                </div>
                            </div>
                        ))}

                        <div className={styles.contactSchedule}>
                            <h4 className={styles.contactScheduleTitle}>
                                Horario de Atención
                            </h4>
                            <div className={styles.contactScheduleRow}>
                                <span>Lunes - Viernes</span>
                                <span>8:00 AM - 6:00 PM</span>
                            </div>
                            <div className={styles.contactScheduleRow}>
                                <span>Sábados</span>
                                <span>9:00 AM - 1:00 PM</span>
                            </div>
                            <div className={styles.contactScheduleRow}>
                                <span>Domingos</span>
                                <span>Cerrado</span>
                            </div>
                        </div>
                    </div>

                    <form className={styles.contactForm} onSubmit={handleSubmit}>
                        <h3 className={styles.contactFormTitle}>Solicitar Consulta</h3>
                        <p className={styles.contactFormSubtitle}>
                            Complete el formulario y nos pondremos en contacto
                        </p>

                        <div className={styles.formRow}>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel} htmlFor="contact-name">Nombre Completo</label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    className={styles.formInput}
                                    placeholder="Su nombre"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({ ...formData, name: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel} htmlFor="contact-email">Email</label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    className={styles.formInput}
                                    placeholder="correo@ejemplo.com"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        <div className={styles.formRow}>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel} htmlFor="contact-phone">Teléfono</label>
                                <input
                                    id="contact-phone"
                                    type="tel"
                                    className={styles.formInput}
                                    placeholder="+57 300 000 0000"
                                    value={formData.phone}
                                    onChange={(e) =>
                                        setFormData({ ...formData, phone: e.target.value })
                                    }
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel} htmlFor="contact-subject">Asunto</label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    className={styles.formInput}
                                    placeholder="Tipo de consulta"
                                    value={formData.subject}
                                    onChange={(e) =>
                                        setFormData({ ...formData, subject: e.target.value })
                                    }
                                />
                            </div>
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.formLabel} htmlFor="contact-message">Mensaje</label>
                            <textarea
                                id="contact-message"
                                className={`${styles.formInput} ${styles.formTextarea}`}
                                placeholder="Describa brevemente su caso..."
                                value={formData.message}
                                onChange={(e) =>
                                    setFormData({ ...formData, message: e.target.value })
                                }
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className={`btnPrimary ${styles.formSubmit}`}>
                            <span>Enviar Consulta</span>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
