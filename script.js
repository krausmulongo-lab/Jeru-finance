// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const mensagem = document.getElementById('mensagem').value;
        
        if (nome && email && telefone) {
            alert(`Merci ${nome} ! Votre message a été envoyé avec succès. Nous vous contacterons très bientôt.`);
            contactForm.reset();
        } else {
            alert('Veuillez remplir tous les champs obligatoires.');
        }
    });
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Mobile menu toggle function
function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

// Attach toggleMenu to hamburger click
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu &&
        !hamburger.contains(event.target) &&
        !navMenu.contains(event.target) &&
        navMenu.classList.contains('active')) {
        toggleMenu();
    }
});

// Close mobile menu on window resize
window.addEventListener('resize', function() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');

    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        toggleMenu();
    }
});

// Touch event optimizations for mobile stability
document.addEventListener('touchstart', function() {}, { passive: true });
document.addEventListener('touchmove', function() {}, { passive: true });

// Service details database (for modal content)
const serviceDetails = {
    // About section details
    'qui-sommes-nous': {
        icon: '🏢',
        title: 'Qui sommes-nous ?',
        content: `
            <p>L'entreprise <strong>JERU FINANCE</strong> est une institution financière, micro crédit et d'épargne en RDC.</p>
            <p>C'est une structure spécialisée dans la gestion et la fourniture de services financiers sécurisés.</p>
        `
    },
    'forme-juridique': {
        icon: '🏛️',
        title: 'Forme juridique',
        content: `<p>SARL "Société à responsabilité limitée", forme juridique courante pour les institutions de microfinance.</p>`
    },
    'vision': {
        icon: '🌟',
        title: 'Vision',
        content: `<p>Acteur financier de référence, reconnu pour la confiance, l'innovation et la fiabilité.</p>`
    },
    'mission': {
        icon: '💼',
        title: 'Mission',
        content: `<p>Créer une relation de confiance et de transparence avec la communauté kimbanguiste.</p>`
    },
    'valeurs': {
        icon: '✨',
        title: 'Nos Valeurs',
        content: `<p>Intégrité, transparence, responsabilité, professionnalisme et inclusion financière.</p>`
    },
    'role': {
        icon: '📌',
        title: 'Rôle',
        content: `<p>Collecter, gérer et orienter les ressources financières pour soutenir le développement.</p>`
    },
    'objectif': {
        icon: '🎯',
        title: 'Objectif',
        content: `<p>Faciliter l'accès au financement et promouvoir l'épargne pour tous.</p>`
    },
    // Services section
    'epargne': {
        icon: '💰',
        title: 'Épargne et Comptes d\'Épargne',
        content: `
            <h4>💰 Collecte d'épargne</h4>
            <p>La collecte de l'épargne permet aux clients de déposer leur argent en sécurité avec des conditions avantageuses.</p>
            <h5>Avantages de nos comptes d'épargne :</h5>
            <ul>
                <li><strong>Sécurité garantie</strong> - Vos fonds sont protégés par des normes bancaires strictes</li>
                <li><strong>Taux d'intérêt compétitifs</strong> - Rendement attractif sur vos économies</li>
                <li><strong>Retraits flexibles</strong> - Accès à vos fonds selon vos besoins</li>
                <li><strong>Comptes adaptés</strong> - Solutions pour particuliers et entreprises</li>
                <li><strong>Suivi personnalisé</strong> - Accompagnement dans votre parcours d'épargne</li>
            </ul>
            <p><em>Développez votre patrimoine en toute sérénité avec JERU Finance.</em></p>
        `
    },
    'agricole': {
        icon: '🌾',
        title: 'Crédit Agricole et Rural',
        content: `
            <h4>🌾 Financement agricole</h4>
            <p>Prêts spécialisés pour agriculteurs, éleveurs et projets agricoles durables en RDC.</p>
            <h5>Nos solutions agricoles :</h5>
            <ul>
                <li><strong>Achat d'équipements</strong> - Tracteurs, outils et machines agricoles</li>
                <li><strong>Investissement foncier</strong> - Acquisition et développement de terres</li>
                <li><strong>Saisonnière</strong> - Financement des campagnes agricoles</li>
                <li><strong>Élevage</strong> - Soutien aux projets d'élevage et aquaculture</li>
                <li><strong>Transformation</strong> - Aide à la création d'unités de transformation</li>
            </ul>
            <h5>Conditions avantageuses :</h5>
            <ul>
                <li>Taux préférentiels pour le secteur agricole</li>
                <li>Échéanciers adaptés aux cycles agricoles</li>
                <li>Accompagnement technique inclus</li>
                <li>Possibilité de moratoire pendant les saisons</li>
            </ul>
        `
    },
    'investissement': {
        icon: '📈',
        title: 'Services Financiers et Investissement',
        content: `
            <h4>📈 Services financiers complets</h4>
            <p>Une gamme complète de services financiers pour faciliter vos opérations quotidiennes et vos projets d'investissement.</p>
            <h5>Nos services financiers :</h5>
            <ul>
                <li><strong>Transferts d'argent</strong> - Nationaux et internationaux sécurisés</li>
                <li><strong>Paiements mobiles</strong> - Solutions de paiement digital</li>
                <li><strong>Assurance</strong> - Protection de vos biens et activités</li>
                <li><strong>Conseil en investissement</strong> - Accompagnement personnalisé</li>
                <li><strong>Financement d'entreprise</strong> - Crédits pour développer votre business</li>
            </ul>
            <h5>Services digitaux :</h5>
            <ul>
                <li>Application mobile JERU Finance</li>
                <li>Banque en ligne sécurisée</li>
                <li>Alertes SMS et notifications</li>
                <li>Support client 24/7</li>
            </ul>
        `
    },
    'formation': {
        icon: '🎓',
        title: 'Formation et Accompagnement',
        content: `
            <h4>🎓 Éducation financière et entrepreneuriale</h4>
            <p>Programme complet de formation pour entrepreneurs, porteurs de projets et particuliers souhaitant améliorer leurs compétences financières.</p>
            <h5>Nos formations :</h5>
            <ul>
                <li><strong>Alphabétisation financière</strong> - Comprendre et gérer son budget</li>
                <li><strong>Création d'entreprise</strong> - Du business plan au lancement</li>
                <li><strong>Gestion d'épargne</strong> - Optimiser ses économies</li>
                <li><strong>Investissement responsable</strong> - Placements sûrs et rentables</li>
                <li><strong>Digital banking</strong> - Maîtriser les outils financiers modernes</li>
            </ul>
            <h5>Format des formations :</h5>
            <ul>
                <li>Ateliers pratiques en présentiel</li>
                <li>Webinaires en ligne accessibles</li>
                <li>Coaching individuel personnalisé</li>
                <li>Supports pédagogiques complets</li>
                <li>Certificats de participation</li>
            </ul>
        `
    },
    'jeunes': {
        icon: '👥',
        title: 'Programme Jeunes Entrepreneurs',
        content: `
            <h4>👥 Accompagnement des jeunes entrepreneurs</h4>
            <p>Programme spécial dédié aux jeunes de 18 à 35 ans souhaitant créer ou développer leur entreprise en RDC.</p>
            <h5>Avantages du programme :</h5>
            <ul>
                <li><strong>Crédits préférentiels</strong> - Taux réduits pour jeunes entrepreneurs</li>
                <li><strong>Mentorat personnalisé</strong> - Accompagnement par des chefs d'entreprise expérimentés</li>
                <li><strong>Formation gratuite</strong> - Accès à tous nos programmes de formation</li>
                <li><strong>Réseau professionnel</strong> - Intégration dans la communauté entrepreneuriale</li>
                <li><strong>Incubateur d'idées</strong> - Espace pour développer vos projets innovants</li>
            </ul>
            <h5>Conditions d'éligibilité :</h5>
            <ul>
                <li>Âge : 18 à 35 ans</li>
                <li>Projet viable et innovant</li>
                <li>Engagement dans le développement local</li>
                <li>Participation aux formations proposées</li>
            </ul>
        `
    },
    'durable': {
        icon: '🌱',
        title: 'Finance Durable et Verte',
        content: `
            <h4>🌱 Finance responsable et développement durable</h4>
            <p>Solutions financières pour projets écologiques, durables et respectueux de l'environnement en République Démocratique du Congo.</p>
            <h5>Domaines soutenus :</h5>
            <ul>
                <li><strong>Énergies renouvelables</strong> - Solaire, éolien, hydroélectricité</li>
                <li><strong>Agriculture durable</strong> - Pratiques respectueuses de l'environnement</li>
                <li><strong>Économie circulaire</strong> - Réduction des déchets et recyclage</li>
                <li><strong>Protection environnementale</strong> - Conservation et restauration</li>
                <li><strong>Tourisme écologique</strong> - Développement touristique responsable</li>
            </ul>
            <h5>Avantages écologiques :</h5>
            <ul>
                <li>Taux préférentiels pour projets verts</li>
                <li>Accompagnement technique spécialisé</li>
                <li>Partenariats avec ONG environnementales</li>
                <li>Certification de projets durables</li>
                <li>Visibilité auprès d'investisseurs responsables</li>
            </ul>
        `
    }
};

// Validation du formulaire REJOIGNEZ-NOUS
document.addEventListener('DOMContentLoaded', function() {
    const joinForm = document.querySelector('#trabalhe form');
    if (joinForm) {
        joinForm.addEventListener('submit', function(e) {
            const nom = document.getElementById('join-nom').value.trim();
            const email = document.getElementById('join-email').value.trim();
            const montant = document.getElementById('join-montant').value.trim();

            if (!nom || !email || !montant) {
                e.preventDefault();
                alert('Veuillez remplir tous les champs obligatoires (nom, email, montant).');
                return false;
            }

            // Validation email basique
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                e.preventDefault();
                alert('Veuillez entrer une adresse email valide.');
                return false;
            }

            // Validation montant (suppression des espaces et vérification numérique)
            const montantNettoye = montant.replace(/\s/g, '');
            if (isNaN(montantNettoye) || parseFloat(montantNettoye) <= 0) {
                e.preventDefault();
                alert('Veuillez entrer un montant valide (chiffres uniquement).');
                return false;
            }

            // Succès - continuer vers demande-credit.html
            alert('Merci ' + nom + '! Votre demande a été soumise. Nous vous contacterons bientôt.');
        });
    }
});

// Gestion des modales de service pour mobile
document.addEventListener('DOMContentLoaded', function() {
    const serviceModal = document.getElementById('serviceModal');
    const modalClose = document.querySelector('.modal-close');

    // Gestion des clics sur "en savoir plus"
    document.querySelectorAll('.saiba-mais').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const card = this.closest('.servico-card') || this.closest('.about-card');
            if (!card) return;

            let serviceKey = card.dataset.service;

            // Détermination automatique du service si pas de data-service
            if (!serviceKey) {
                const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
                if (title.includes('épargne')) serviceKey = 'epargne';
                else if (title.includes('agricole')) serviceKey = 'agricole';
                else if (title.includes('investissement')) serviceKey = 'investissement';
                else if (title.includes('formation')) serviceKey = 'formation';
                else if (title.includes('jeunes')) serviceKey = 'jeunes';
                else if (title.includes('durable') || title.includes('vert')) serviceKey = 'durable';
            }

            if (serviceKey) {
                openServiceModal(serviceKey);
            }
        });
    });

    // Fonction pour ouvrir la modale
    function openServiceModal(serviceKey) {
        if (!serviceModal) return;

        const details = serviceDetails[serviceKey];
        if (!details) return;

        // Mise à jour du contenu de la modale
        const modalIcon = document.getElementById('modalIcon');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        if (modalIcon) modalIcon.innerHTML = details.icon;
        if (modalTitle) modalTitle.textContent = details.title;
        if (modalBody) modalBody.innerHTML = details.content;

        // Affichage de la modale avec animation
        requestAnimationFrame(() => {
            serviceModal.classList.add('open');
        });

        // Prévention du scroll du body
        document.body.style.overflow = 'hidden';

        // Focus sur la modale pour l'accessibilité
        setTimeout(() => {
            if (modalClose) modalClose.focus();
        }, 350); // Increased delay for smooth animation
    }

    // Fonction pour fermer la modale
    function closeServiceModal() {
        if (!serviceModal) return;

        serviceModal.classList.remove('open');
        document.body.style.overflow = '';

        // Retour du focus à l'élément qui a ouvert la modale
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.closest('.service-modal')) {
            // Remettre le focus sur le dernier élément focusable hors modale
            const focusableElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            const lastFocusable = Array.from(focusableElements).filter(el => !el.closest('.service-modal')).pop();
            if (lastFocusable) lastFocusable.focus();
        }
    }

    // Gestionnaires d'événements pour fermer la modale
    if (modalClose) {
        modalClose.addEventListener('click', closeServiceModal);
    }


    if (serviceModal) {
        // Fermeture en cliquant sur le fond
        serviceModal.addEventListener('click', function(e) {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });

        // Fermeture avec la touche Échap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && serviceModal.classList.contains('open')) {
                closeServiceModal();
            }
        });
    }

    // Gestion spéciale pour mobile - prévention du scroll accidentel et swipe to close
    if ('ontouchstart' in window) {
        let touchStartY = 0;
        let touchStartTime = 0;

        serviceModal.addEventListener('touchstart', function(e) {
            touchStartY = e.touches[0].clientY;
            touchStartTime = Date.now();
        }, { passive: true });

        serviceModal.addEventListener('touchmove', function(e) {
            const touchY = e.touches[0].clientY;
            const modalContent = e.target.closest('.modal-content');

            // Permettre le scroll seulement dans le contenu de la modale
            if (!modalContent) {
                e.preventDefault();
            }
        }, { passive: false });

        // Swipe to close functionality
        let swipeStartY = 0;
        let swipeInProgress = false;

        serviceModal.addEventListener('touchstart', function(e) {
            if (e.target.closest('.modal-content')) {
                swipeStartY = e.touches[0].clientY;
                swipeInProgress = true;
            }
        }, { passive: true });

        serviceModal.addEventListener('touchmove', function(e) {
            if (!swipeInProgress) return;

            const currentY = e.touches[0].clientY;
            const deltaY = currentY - swipeStartY;

            // Only allow downward swipe from top of modal
            if (deltaY > 0 && e.target.closest('.modal-content')) {
                const modalContent = serviceModal.querySelector('.modal-content');
                if (modalContent) {
                    const progress = Math.min(deltaY / 200, 1); // Max 200px swipe
                    modalContent.style.transform = `translateY(${progress * 50}px)`;
                    modalContent.style.transition = 'none';
                }
            }
        }, { passive: true });

        serviceModal.addEventListener('touchend', function(e) {
            if (!swipeInProgress) return;

            const endY = e.changedTouches[0].clientY;
            const deltaY = endY - swipeStartY;

            swipeInProgress = false;

            const modalContent = serviceModal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.transition = 'transform 0.3s ease-out';

                // If swiped down more than 100px, close modal
                if (deltaY > 100) {
                    closeServiceModal();
                } else {
                    modalContent.style.transform = 'translateY(0)';
                }
            }
        });
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.valor-card, .servico-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});
