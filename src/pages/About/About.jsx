import { Cpu, Wrench, Shield, Home, Award, Zap, Users, Quote, MapPin, Camera, PlayCircle } from 'lucide-react';
import Footer from '../../components/Footer/Footer';
import './About.scss';

const About = () => {
    return (
        <div className="about-page">
            {/* ── Hero Section ────────────────────────────── */}
            <section className="about-hero">
                <div className="container about-hero__content">
                    <span className="about-hero__tag">INNOVATION & EXPERTISE</span>
                    <h1>Bienvenue chez <strong>NEWOTEG</strong> : Votre expert en composants électroniques et équipements techniques.</h1>
                    <p>
                        Votre partenaire de confiance pour l'innovation technique au Cameroun, alliant précision et performance depuis plus de 10 ans.
                    </p>
                    <div className="about-hero__actions">
                        <button className="btn btn--primary">Découvrir nos produits &rarr;</button>
                        <button className="btn btn--white">Nos Services</button>
                    </div>
                </div>
            </section>

            {/* ── Expertise ─────────────────────────────── */}
            <section className="about-expertise container">
                <div className="about-expertise__text">
                    <h2>Une expertise bâtie depuis 2011</h2>
                    <p>
                        Fondée le 26 septembre 2011, NEW WORLD TECHNOLOGY GROUP, plus connue sous le nom de <strong>NEWOTEG</strong> SARL, est une entreprise camerounaise basée à Douala.
                    </p>
                    <p>
                        Forte de plus d'une décennie d'expérience technique, notre société a su évoluer pour répondre aux besoins grandissants en matériel de précision. Notre parcours est marqué par une recherche constante de qualité et de satisfaction client.
                    </p>
                    <p>
                        Aujourd'hui, nous mettons notre expertise au service des professionnels et des particuliers en vous proposant le meilleur de l'équipement technique mondial, directement accessible sur le marché local.
                    </p>
                </div>
                <div className="about-expertise__image">
                    <img src="/images/about_expertise.png" alt="Ingénieurs NEWOTEG" />
                </div>
            </section>

            {/* ── Offres ─────────────────────────── */}
            <section className="about-offers bg-light">
                <div className="container">
                    <div className="section-header">
                        <h2>Ce que nous offrons</h2>
                        <p>UNE GAMME COMPLÈTE DE SOLUTIONS TECHNIQUES POUR PARTICULIERS ET PROFESSIONNELS.</p>
                    </div>

                    <div className="offers-grid">
                        <div className="offer-card">
                            <div className="offer-card__icon">
                                <Cpu size={24} />
                            </div>
                            <h3>Composants Électroniques</h3>
                            <p>L'assise indispensable des spécialistes et créateurs : modules de commande, circuits intégrés, diodes, transistors et plus encore.</p>
                        </div>
                        <div className="offer-card">
                            <div className="offer-card__icon">
                                <Wrench size={24} />
                            </div>
                            <h3>Outillage Technique</h3>
                            <p>Des outils de test aux appareils de mesure, professionnels et amateurs exigent des instruments performants de précision.</p>
                        </div>
                        <div className="offer-card">
                            <div className="offer-card__icon">
                                <Shield size={24} />
                            </div>
                            <h3>Sécurité</h3>
                            <p>Votre sérénité est notre priorité : systèmes de vidéosurveillance, alarmes et solutions de contrôle d'accès pour un environnement sûr et protégé.</p>
                        </div>
                        <div className="offer-card">
                            <div className="offer-card__icon">
                                <Home size={24} />
                            </div>
                            <h3>Équipement Maison</h3>
                            <p>Des luminaires LED aux accessoires domotiques, nos solutions intelligentes et durables transforment votre confort au quotidien.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Valeurs ───────────────────────────── */}
            <section className="about-values container">
                <div className="section-header">
                    <h2>Nos Valeurs</h2>
                </div>

                <div className="values-grid">
                    <div className="value-card">
                        <div className="value-card__icon-wrap">
                            <div className="value-card__icon">
                                <Award size={20} />
                            </div>
                        </div>
                        <h3>Qualité</h3>
                        <p>NOUS SÉLECTIONNONS RIGOUREUSEMENT CHACUN DE NOS PRODUITS POUR VOUS GARANTIR LA DURABILITÉ ET LA PERFORMANCE DE VOS CHOIX SUR LE LONG TERME.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-card__icon-wrap">
                            <div className="value-card__icon">
                                <Zap size={20} />
                            </div>
                        </div>
                        <h3>Innovation</h3>
                        <p>À LA POINTE DE LA TECHNOLOGIE MODERNE, NOUS INTÉGRONS CONSTAMMENT LES DERNIÈRES AVANCÉES MONDIALES POUR ANTICIPER LES BESOINS DE NOTRE MARCHÉ.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-card__icon-wrap">
                            <div className="value-card__icon">
                                <Users size={20} />
                            </div>
                        </div>
                        <h3>Proximité</h3>
                        <p>BASÉS À DOUALA, NOUS OFFRONS UN SERVICE CLIENT RÉACTIF ET PERSONNALISÉ POUR ACCOMPAGNER CHAQUE PROFESSIONNEL OU PARTICULIER DANS SA RÉGION.</p>
                    </div>
                </div>
            </section>

            {/* ── Équipe ───────────────────────────── */}
            <section className="about-team bg-light">
                <div className="container">
                    <div className="section-header text-left">
                        <h2>L'équipe dirigeante</h2>
                        <p>L'ADN DE NEWOTEG repose sur l'expertise de ses fondateurs, dévoués à vous fournir les meilleurs équipements techniques du marché.</p>
                    </div>

                    <div className="team-grid">
                        <div className="team-card">
                            <div className="team-card__image">
                                <img src="/images/img-equipe/1.png" alt="Jude Fogueng" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Jude+Fogueng&background=random'; }} />
                            </div>
                            <h3>Jude Fogueng</h3>
                            <span className="team-card__role">Gérant Statutaire</span>
                        </div>
                        <div className="team-card">
                            <div className="team-card__image">
                                <img src="/images/img-equipe/2.png" alt="Gaye Doris" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Gaye+Doris&background=random'; }} />
                            </div>
                            <h3>Gaye Doris</h3>
                            <span className="team-card__role">Responsable de Caisse</span>
                        </div>
                        <div className="team-card">
                            <div className="team-card__image">
                                <img src="/images/img-equipe/3.png" alt="Fogueng Noubissi Kely Rachel" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Fogueng+Noubissi+Kely+Rachel&background=random'; }} />
                            </div>
                            <h3 style={{ fontSize: '0.95rem' }}>Fogueng Noubissi Kely Rachel</h3>
                            <span className="team-card__role">Responsable des Systèmes Logiciels</span>
                        </div>
                        <div className="team-card">
                            <div className="team-card__image">
                                <img src="/images/img-equipe/4.png" alt="Directeur Général" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Directeur+Général&background=random'; }} />
                            </div>
                            <h3>Directeur Général</h3>
                            <span className="team-card__role">Direction</span>
                        </div>
                        <div className="team-card">
                            <div className="team-card__image">
                                <img src="/images/img-equipe/5.png" alt="Comptable" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Comptable&background=random'; }} />
                            </div>
                            <h3>Comptable</h3>
                            <span className="team-card__role">Comptabilité</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Galerie Médias ─────────────────────────── */}
            <section className="about-gallery bg-light">
                <div className="container">
                    <div className="section-header">
                        <h2>Notre Entreprise en Images</h2>
                        <p>Découvrez nos installations, nos produits et notre équipe en action chez NEWOTEG.</p>
                        <div className="header-divider"></div>
                    </div>

                    <div className="gallery-grid">
                        {/* Placeholder 1 */}
                        <div className="gallery-item">
                            <div className="gallery-item__overlay">
                                <Camera size={40} />
                                <span>Voir l'image</span>
                            </div>
                            <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Nos locaux" />
                        </div>
                        {/* Placeholder 2: Video */}
                        <div className="gallery-item gallery-item--video">
                            <div className="gallery-item__overlay">
                                <PlayCircle size={48} />
                                <span>Lancer la vidéo</span>
                            </div>
                            <img src="https://images.unsplash.com/photo-1563770660941-20978e870e26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Présentation" />
                        </div>
                        {/* Placeholder 3 */}
                        <div className="gallery-item">
                            <div className="gallery-item__overlay">
                                <Camera size={40} />
                                <span>Voir l'image</span>
                            </div>
                            <img src="https://images.unsplash.com/photo-1544725121-be3bf52e2dc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Matériel technique" />
                        </div>
                        {/* Placeholder 4 */}
                        <div className="gallery-item">
                            <div className="gallery-item__overlay">
                                <Camera size={40} />
                                <span>Voir l'image</span>
                            </div>
                            <img src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Équipements" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Localisation & Contact ──────────────────── */}
            <section className="about-location">
                <div className="container">
                    <div className="location-wrapper">
                        <div className="location-info">
                            <h2>Nous trouver</h2>
                            <p className="location-subtitle">Venez nous rendre visite dans nos locaux situés en plein cœur de Douala.</p>

                            <div className="location-card">
                                <div className="location-card__icon">
                                    <MapPin size={28} />
                                </div>
                                <div className="location-card__content">
                                    <h3>Siège Principal</h3>
                                    <p>Camp Yabassi, Douala - Cameroun</p>
                                    <span>Ouvert du Lundi au Samedi : 8h00 - 18h00</span>
                                </div>
                            </div>

                            <button className="btn btn--primary mt-4">Nous Contacter &rarr;</button>
                        </div>

                        <div className="location-map">
                            {/* Google Maps iFrame for Camp Yabassi Douala */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15919.22723709735!2d9.70428585!3d4.05389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1061128540c4974f%3A0x6bbaaaaae875df6a!2sCamp%20Yabassi%2C%20Douala%2C%20Cameroun!5e0!3m2!1sfr!2sfr!4v1689360000000!5m2!1sfr!2sfr"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Carte Camp Yabassi NEWOTEG"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Témoignages ───────────────────────────── */}
            <section className="about-testimonials">
                <div className="container">
                    <div className="section-header">
                        <h2>Ce que disent nos clients</h2>
                        <p>Découvrez les retours de nos clients professionnels et particuliers sur nos produits et services.</p>
                        <div className="header-divider"></div>
                    </div>

                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <Quote className="quote-icon" size={32} />
                            <p className="testimonial-card__text">
                                "L'excellence des composants techniques est bien au rendez-vous. NEWOTEG s'est devenu mon fournisseur principal pour tous mes projets de maintenance industrielle."
                            </p>
                            <div className="testimonial-card__author">
                                <strong>Jean-Marc Teguo</strong>
                                <span>Responsable Maintenance</span>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <Quote className="quote-icon" size={32} />
                            <p className="testimonial-card__text">
                                "Le matériel de soudure est d'une précision incroyable. On sent que NEWOTEG sélectionne uniquement des produits de qualité professionnelle."
                            </p>
                            <div className="testimonial-card__author">
                                <strong>Samuel Etiko</strong>
                                <span>Électricien Indépendant</span>
                            </div>
                        </div>
                        <div className="testimonial-card">
                            <Quote className="quote-icon" size={32} />
                            <p className="testimonial-card__text">
                                "Service client exceptionnel. Ils m'ont conseillé sur le meilleur système de vidéosurveillance pour mon commerce. Je recommande vivement !"
                            </p>
                            <div className="testimonial-card__author">
                                <strong>Marie-Louise Ngo</strong>
                                <span>Gérante de Magasin</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
