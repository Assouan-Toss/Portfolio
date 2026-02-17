
// Variables globales
let isAuthenticated = false;
let isDarkTheme = false;
let currentDashboardTab = 'home';
let projects = [
    { id: 1, title: "Plateforme E-commerce", year: "2023", desc: "Solution complète de vente en ligne", tech: ["React", "Node.js", "MongoDB"] },
    { id: 2, title: "Application de Gestion RH", year: "2022", desc: "Application mobile pour la gestion des ressources humaines", tech: ["Flutter", "Firebase"] },
    { id: 3, title: "Dashboard Analytique", year: "2023", desc: "Tableau de bord interactif en temps réel", tech: ["Vue.js", "D3.js", "Python"] }
];

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initSwiper();
    initAnimations();
    initCharts();
    initEventListeners();
    initDashboard();
    loadStats();
    initNameAnimation();
    initTypingEffect();
});

// Gestion du thème
function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        isDarkTheme = true;
    }
}

// Initialiser le swiper (carrousel)
function initSwiper() {
    const swiper = new Swiper('.testimonialsSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            }
        }
    });
}

// Animations au scroll
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate').forEach(el => observer.observe(el));
}

// Animation du nom interactif
function initNameAnimation() {
    const nameElements = document.querySelectorAll('.hero-name');
    if (nameElements.length === 0) return;

    nameElements.forEach(nameElement => {
        const nameText = nameElement.innerText;
        nameElement.innerHTML = '';

        for (let i = 0; i < nameText.length; i++) {
            const letter = nameText[i] === ' ' ? '&nbsp;' : nameText[i];
            const span = document.createElement('span');
            span.innerHTML = letter;

            span.addEventListener('mouseover', function () {
                this.classList.add('rubberBand');
                // Remove class after animation completes to allow re-trigger
                setTimeout(() => {
                    this.classList.remove('rubberBand');
                }, 1000);
            });

            nameElement.appendChild(span);
        }
    });
}

// Effet machine à écrire
function initTypingEffect() {
    const statusElement = document.getElementById('typingStatus');
    if (!statusElement) return;

    const text = "Référent Digital || Développeur web/mobile";
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            statusElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50); // Vitesse de frappe
        }
    }

    // Démarrer après un petit délai pour l'intro
    setTimeout(typeWriter, 1000);
}

// Initialiser les graphiques
function initCharts() {
    // Graphique de satisfaction 1
    const ctx1 = document.getElementById('satisfactionChart1').getContext('2d');
    new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['Satisfaction', 'Insatisfaction'],
            datasets: [{
                data: [95, 5],
                backgroundColor: ['#36D399', '#E5E7EB'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Graphique de satisfaction 2
    const ctx2 = document.getElementById('satisfactionChart2').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Satisfaction', 'Insatisfaction'],
            datasets: [{
                data: [92, 8],
                backgroundColor: ['#36D399', '#E5E7EB'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    // Graphique de satisfaction 3
    const ctx3 = document.getElementById('satisfactionChart3').getContext('2d');
    new Chart(ctx3, {
        type: 'doughnut',
        data: {
            labels: ['Satisfaction', 'Insatisfaction'],
            datasets: [{
                data: [98, 2],
                backgroundColor: ['#36D399', '#E5E7EB'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '70%',
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Initialiser les événements
function initEventListeners() {
    // Menu mobile
    document.getElementById('menuToggle').addEventListener('click', function () {
        document.getElementById('navLinks').classList.toggle('active');
    });

    // Fermer le menu mobile au clic sur un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function () {
            document.getElementById('navLinks').classList.remove('active');
        });
    });

    // Toggle thème
    document.getElementById('themeToggle').addEventListener('click', function () {
        isDarkTheme = !isDarkTheme;
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('portfolio-theme', isDarkTheme ? 'dark' : 'light');
    });

    // Bouton d'authentification
    document.getElementById('authBtn').addEventListener('click', function () {
        if (isAuthenticated) {
            showDashboard();
        } else {
            document.getElementById('authModal').style.display = 'flex';
        }
    });

    // Fermer la modal d'authentification
    document.getElementById('authClose').addEventListener('click', function () {
        document.getElementById('authModal').style.display = 'none';
    });

    // Formulaire de connexion
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Authentification simple (pour démo)
        if (username === 'admin' && password === 'admin123') {
            isAuthenticated = true;
            document.getElementById('authModal').style.display = 'none';
            showDashboard();
            showNotification('Connexion réussie ! Bienvenue dans votre espace administrateur.', 'success');
        } else {
            showNotification('Identifiants incorrects. Utilisez admin / admin123 pour la démo.', 'error');
        }
    });

    // Formulaire de contact
    document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
        showNotification('Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
        this.reset();
        document.getElementById('budgetValue').textContent = '10 000 €';
    });

    // Slider de budget
    const budgetSlider = document.querySelector('input[type="range"]');
    if (budgetSlider) {
        budgetSlider.addEventListener('input', function () {
            document.getElementById('budgetValue').textContent = this.value + ' €';
        });
    }

    // Déconnexion
    document.getElementById('logoutBtn').addEventListener('click', function (e) {
        e.preventDefault();
        isAuthenticated = false;
        hideDashboard();
        showNotification('Vous avez été déconnecté avec succès.', 'info');
    });
}

// Initialiser le dashboard
function initDashboard() {
    // Gestion des onglets du dashboard
    document.querySelectorAll('.dashboard-menu a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            // Mettre à jour la classe active
            document.querySelectorAll('.dashboard-menu a').forEach(item => {
                item.classList.remove('active');
            });
            this.classList.add('active');

            // Charger le contenu de l'onglet
            const tab = this.getAttribute('data-tab');
            loadDashboardTab(tab);
        });
    });

    // Charger le premier onglet
    loadDashboardTab('home');
}

// Charger un onglet du dashboard
function loadDashboardTab(tab) {
    currentDashboardTab = tab;
    const contentDiv = document.getElementById('dashboard-tab-content');
    const titleMap = {
        'home': 'Tableau de bord',
        'projects': 'Gestion des projets',
        'services': 'Gestion des services',
        'testimonials': 'Témoignages clients',
        'skills': 'Compétences techniques',
        'theme': 'Personnalisation du thème',
        'editor': 'Éditeur de code',
        'settings': 'Paramètres'
    };

    document.getElementById('dashboardTitle').textContent = titleMap[tab] || 'Tableau de bord';

    switch (tab) {
        case 'home':
            contentDiv.innerHTML = getDashboardHomeContent();
            break;
        case 'projects':
            contentDiv.innerHTML = getDashboardProjectsContent();
            initProjectsManagement();
            break;
        case 'services':
            contentDiv.innerHTML = getDashboardServicesContent();
            break;
        case 'skills':
            contentDiv.innerHTML = getDashboardSkillsContent();
            initSkillsManagement();
            break;
        case 'theme':
            contentDiv.innerHTML = getDashboardThemeContent();
            initThemeCustomization();
            break;
        case 'editor':
            contentDiv.innerHTML = getDashboardEditorContent();
            initCodeEditor();
            break;
        default:
            contentDiv.innerHTML = getDashboardHomeContent();
    }
}

// Contenu du dashboard - Accueil
function getDashboardHomeContent() {
    return `
                <div class="welcome-message" style="margin-bottom: 2rem;">
                    <h3 style="margin-bottom: 1rem;">Bienvenue dans votre espace d'administration</h3>
                    <p>Gérez tous les aspects de votre portfolio depuis cette interface intuitive.</p>
                </div>
                
                <div class="stats-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
                    <div class="stat-card" style="background: rgba(108, 99, 255, 0.1); padding: 1.5rem; border-radius: var(--border-radius); text-align: center;">
                        <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">${projects.length}</div>
                        <div>Projets publiés</div>
                    </div>
                    
                    <div class="stat-card" style="background: rgba(54, 211, 153, 0.1); padding: 1.5rem; border-radius: var(--border-radius); text-align: center;">
                        <div style="font-size: 2.5rem; font-weight: 700; color: var(--success-color); margin-bottom: 0.5rem;">12</div>
                        <div>Services actifs</div>
                    </div>
                    
                    <div class="stat-card" style="background: rgba(255, 101, 132, 0.1); padding: 1.5rem; border-radius: var(--border-radius); text-align: center;">
                        <div style="font-size: 2.5rem; font-weight: 700; color: var(--accent-color); margin-bottom: 0.5rem;">8</div>
                        <div>Témoignages</div>
                    </div>
                    
                    <div class="stat-card" style="background: rgba(251, 189, 35, 0.1); padding: 1.5rem; border-radius: var(--border-radius); text-align: center;">
                        <div style="font-size: 2.5rem; font-weight: 700; color: var(--warning-color); margin-bottom: 0.5rem;">95%</div>
                        <div>Satisfaction</div>
                    </div>
                </div>
                
                <div class="quick-actions" style="margin-bottom: 3rem;">
                    <h3 style="margin-bottom: 1.5rem;">Actions rapides</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
                        <button class="btn btn-primary" onclick="loadDashboardTab('projects')">
                            <i class="fas fa-plus"></i>
                            Ajouter un projet
                        </button>
                        <button class="btn btn-secondary" onclick="loadDashboardTab('testimonials')">
                            <i class="fas fa-comment-medical"></i>
                            Ajouter un témoignage
                        </button>
                        <button class="btn btn-secondary" onclick="loadDashboardTab('theme')">
                            <i class="fas fa-palette"></i>
                            Changer le thème
                        </button>
                    </div>
                </div>
                
                <div class="recent-activity">
                    <h3 style="margin-bottom: 1.5rem;">Activité récente</h3>
                    <div style="background: rgba(255, 255, 255, 0.05); border-radius: var(--border-radius); padding: 1.5rem;">
                        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border-bottom: 1px solid rgba(108, 99, 255, 0.1);">
                            <div style="width: 40px; height: 40px; background: var(--gradient); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                                <i class="fas fa-project-diagram"></i>
                            </div>
                            <div>
                                <div style="font-weight: 500;">Nouveau projet ajouté</div>
                                <div style="font-size: 0.9rem; color: var(--text-light);">Il y a 2 heures</div>
                            </div>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; border-bottom: 1px solid rgba(108, 99, 255, 0.1);">
                            <div style="width: 40px; height: 40px; background: var(--gradient); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                                <i class="fas fa-comment"></i>
                            </div>
                            <div>
                                <div style="font-weight: 500;">Témoignage modéré</div>
                                <div style="font-size: 0.9rem; color: var(--text-light);">Il y a 1 jour</div>
                            </div>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem;">
                            <div style="width: 40px; height: 40px; background: var(--gradient); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                                <i class="fas fa-palette"></i>
                            </div>
                            <div>
                                <div style="font-weight: 500;">Thème mis à jour</div>
                                <div style="font-size: 0.9rem; color: var(--text-light);">Il y a 3 jours</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Contenu du dashboard - Projets
function getDashboardProjectsContent() {
    let projectsHTML = projects.map(project => `
                <div class="project-item" style="border: 1px solid rgba(108, 99, 255, 0.1); border-radius: var(--border-radius); padding: 1.5rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4 style="margin-bottom: 0.5rem;">${project.title}</h4>
                        <p style="color: var(--text-light); margin-bottom: 0.5rem;">${project.desc}</p>
                        <div style="display: flex; gap: 0.5rem;">
                            ${project.tech.map(tech => `<span style="background: rgba(108, 99, 255, 0.1); color: var(--primary-color); padding: 0.2rem 0.6rem; border-radius: 20px; font-size: 0.8rem;">${tech}</span>`).join('')}
                        </div>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-secondary" onclick="editProject(${project.id})" style="padding: 0.5rem 1rem;">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn" onclick="deleteProject(${project.id})" style="padding: 0.5rem 1rem; background: rgba(255, 101, 132, 0.1); color: var(--accent-color);">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');

    return `
                <div class="projects-management">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <h3>Gestion des projets</h3>
                        <button class="btn btn-primary" onclick="showAddProjectModal()">
                            <i class="fas fa-plus"></i>
                            Ajouter un projet
                        </button>
                    </div>
                    
                    <div id="projectsList">
                        ${projectsHTML}
                    </div>
                    
                    <div id="addProjectModal" style="display: none; margin-top: 2rem; padding: 2rem; background: rgba(108, 99, 255, 0.05); border-radius: var(--border-radius);">
                        <h4 style="margin-bottom: 1.5rem;">Ajouter un nouveau projet</h4>
                        <div style="display: grid; gap: 1rem;">
                            <input type="text" id="projectTitleInput" placeholder="Titre du projet" class="form-control">
                            <textarea id="projectDescInput" placeholder="Description" class="form-control" rows="3"></textarea>
                            <input type="text" id="projectTechInput" placeholder="Technologies (séparées par des virgules)" class="form-control">
                            <input type="text" id="projectYearInput" placeholder="Année" class="form-control">
                            <input type="text" id="projectImageInput" placeholder="URL de l'image" class="form-control">
                            <div style="display: flex; gap: 1rem;">
                                <button class="btn btn-primary" onclick="addProject()">Ajouter</button>
                                <button class="btn btn-secondary" onclick="hideAddProjectModal()">Annuler</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

// Gestion des projets
let editingProjectId = null;

function initProjectsManagement() {
    // Cette fonction initialise les événements pour la gestion des projets
}

function showAddProjectModal() {
    document.getElementById('addProjectModal').style.display = 'block';
    editingProjectId = null;
}

function hideAddProjectModal() {
    document.getElementById('addProjectModal').style.display = 'none';
}

function addProject() {
    const title = document.getElementById('projectTitleInput').value;
    const desc = document.getElementById('projectDescInput').value;
    const tech = document.getElementById('projectTechInput').value.split(',').map(t => t.trim());
    const year = document.getElementById('projectYearInput').value;

    if (!title || !desc) {
        showNotification('Veuillez remplir le titre et la description', 'error');
        return;
    }

    if (editingProjectId) {
        // Modification
        const projectIndex = projects.findIndex(p => p.id === editingProjectId);
        if (projectIndex !== -1) {
            projects[projectIndex] = {
                ...projects[projectIndex],
                title,
                desc,
                tech: tech.filter(t => t),
                year
            };
            showNotification('Projet modifié avec succès', 'success');
        }
    } else {
        // Ajout
        const newProject = {
            id: projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1,
            title,
            desc,
            tech: tech.filter(t => t),
            year
        };
        projects.push(newProject);
        showNotification('Projet ajouté avec succès', 'success');
    }

    hideAddProjectModal();
    loadDashboardTab('projects');
}

function editProject(id) {
    const project = projects.find(p => p.id === id);
    if (project) {
        document.getElementById('projectTitleInput').value = project.title;
        document.getElementById('projectDescInput').value = project.desc;
        document.getElementById('projectTechInput').value = project.tech.join(', ');
        document.getElementById('projectYearInput').value = project.year;
        document.getElementById('projectImageInput').value = '';
        editingProjectId = id;
        document.getElementById('addProjectModal').style.display = 'block';
    }
}

function deleteProject(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
        projects = projects.filter(p => p.id !== id);
        showNotification('Projet supprimé avec succès', 'success');
        loadDashboardTab('projects');
    }
}

// Contenu du dashboard - Compétences
function getDashboardSkillsContent() {
    const skills = ['UI/UX Design', 'HTML/CSS', 'JavaScript', 'React', 'Vue.js', 'Node.js', 'PHP', 'Laravel', 'MySQL', 'MongoDB', 'Flutter', 'Dart', 'Figma', 'Adobe XD', 'Git', 'AWS', 'Docker'];

    return `
                <div class="skills-management">
                    <h3 style="margin-bottom: 1.5rem;">Gestion des compétences</h3>
                    
                    <div style="margin-bottom: 2rem;">
                        <h4 style="margin-bottom: 1rem;">Compétences actuelles</h4>
                        <div id="skillsContainer" style="display: flex; flex-wrap: wrap; gap: 0.8rem; margin-bottom: 2rem;">
                            ${skills.map(skill => `
                                <div class="skill-tag-editable" style="background: rgba(108, 99, 255, 0.1); color: var(--primary-color); padding: 0.5rem 1rem; border-radius: 50px; display: flex; align-items: center; gap: 0.5rem;">
                                    ${skill}
                                    <button onclick="removeSkill('${skill}')" style="background: none; border: none; color: var(--accent-color); cursor: pointer;">
                                        <i class="fas fa-times"></i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div>
                        <h4 style="margin-bottom: 1rem;">Ajouter une compétence</h4>
                        <div style="display: flex; gap: 1rem;">
                            <input type="text" id="newSkillInput" placeholder="Nouvelle compétence" class="form-control">
                            <button class="btn btn-primary" onclick="addSkill()">
                                <i class="fas fa-plus"></i>
                                Ajouter
                            </button>
                        </div>
                    </div>
                </div>
            `;
}

function initSkillsManagement() {
    // Cette fonction initialise les événements pour la gestion des compétences
}

function addSkill() {
    const skillInput = document.getElementById('newSkillInput');
    const skill = skillInput.value.trim();

    if (skill) {
        // Ici, vous devriez ajouter la logique pour sauvegarder la compétence
        showNotification(`Compétence "${skill}" ajoutée`, 'success');
        skillInput.value = '';

        // Pour la démo, on recharge l'onglet
        setTimeout(() => {
            loadDashboardTab('skills');
        }, 500);
    }
}

function removeSkill(skill) {
    if (confirm(`Supprimer la compétence "${skill}" ?`)) {
        showNotification(`Compétence "${skill}" supprimée`, 'info');

        // Pour la démo, on recharge l'onglet
        setTimeout(() => {
            loadDashboardTab('skills');
        }, 500);
    }
}

// Contenu du dashboard - Thème
function getDashboardThemeContent() {
    return `
                <div class="theme-customization">
                    <h3 style="margin-bottom: 1.5rem;">Personnalisation du thème</h3>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem;">
                        <div>
                            <h4 style="margin-bottom: 1rem;">Couleurs principales</h4>
                            <div style="display: grid; gap: 1rem;">
                                <div>
                                    <label style="display: block; margin-bottom: 0.5rem;">Couleur primaire</label>
                                    <input type="color" id="primaryColorPicker" value="#6C63FF" class="form-control" style="padding: 0; height: 50px;">
                                </div>
                                
                                <div>
                                    <label style="display: block; margin-bottom: 0.5rem;">Couleur secondaire</label>
                                    <input type="color" id="secondaryColorPicker" value="#2D2B55" class="form-control" style="padding: 0; height: 50px;">
                                </div>
                                
                                <div>
                                    <label style="display: block; margin-bottom: 0.5rem;">Couleur d'accent</label>
                                    <input type="color" id="accentColorPicker" value="#FF6584" class="form-control" style="padding: 0; height: 50px;">
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h4 style="margin-bottom: 1rem;">Thèmes prédéfinis</h4>
                            <div style="display: grid; gap: 1rem;">
                                <button class="btn btn-secondary" onclick="applyTheme('light')" style="text-align: left;">
                                    <i class="fas fa-sun"></i>
                                    Thème clair
                                </button>
                                
                                <button class="btn btn-secondary" onclick="applyTheme('dark')" style="text-align: left;">
                                    <i class="fas fa-moon"></i>
                                    Thème sombre
                                </button>
                                
                                <button class="btn btn-secondary" onclick="applyTheme('blue')" style="text-align: left;">
                                    <i class="fas fa-palette"></i>
                                    Thème bleu
                                </button>
                                
                                <button class="btn btn-secondary" onclick="applyTheme('purple')" style="text-align: left;">
                                    <i class="fas fa-palette"></i>
                                    Thème violet
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 2rem;">
                        <button class="btn btn-primary" onclick="applyCustomTheme()">
                            <i class="fas fa-check"></i>
                            Appliquer les changements
                        </button>
                        
                        <button class="btn btn-secondary" onclick="resetTheme()" style="margin-left: 1rem;">
                            <i class="fas fa-undo"></i>
                            Réinitialiser
                        </button>
                    </div>
                </div>
            `;
}

function initThemeCustomization() {
    // Cette fonction initialise les événements pour la personnalisation du thème
}

function applyTheme(themeName) {
    switch (themeName) {
        case 'dark':
            document.body.classList.add('dark-theme');
            isDarkTheme = true;
            localStorage.setItem('portfolio-theme', 'dark');
            break;
        case 'light':
            document.body.classList.remove('dark-theme');
            isDarkTheme = false;
            localStorage.setItem('portfolio-theme', 'light');
            break;
        case 'blue':
            document.documentElement.style.setProperty('--primary-color', '#3B82F6');
            document.documentElement.style.setProperty('--secondary-color', '#1E40AF');
            break;
        case 'purple':
            document.documentElement.style.setProperty('--primary-color', '#8B5CF6');
            document.documentElement.style.setProperty('--secondary-color', '#5B21B6');
            break;
    }

    showNotification(`Thème "${themeName}" appliqué`, 'success');
}

function applyCustomTheme() {
    const primaryColor = document.getElementById('primaryColorPicker').value;
    const secondaryColor = document.getElementById('secondaryColorPicker').value;
    const accentColor = document.getElementById('accentColorPicker').value;

    document.documentElement.style.setProperty('--primary-color', primaryColor);
    document.documentElement.style.setProperty('--secondary-color', secondaryColor);
    document.documentElement.style.setProperty('--accent-color', accentColor);

    showNotification('Couleurs personnalisées appliquées', 'success');
}

function resetTheme() {
    document.documentElement.style.setProperty('--primary-color', '#6C63FF');
    document.documentElement.style.setProperty('--secondary-color', '#2D2B55');
    document.documentElement.style.setProperty('--accent-color', '#FF6584');
    document.body.classList.remove('dark-theme');
    isDarkTheme = false;
    localStorage.setItem('portfolio-theme', 'light');

    document.getElementById('primaryColorPicker').value = '#6C63FF';
    document.getElementById('secondaryColorPicker').value = '#2D2B55';
    document.getElementById('accentColorPicker').value = '#FF6584';

    showNotification('Thème réinitialisé', 'info');
}

// Contenu du dashboard - Éditeur de code
function getDashboardEditorContent() {
    return `
                <div class="code-editor">
                    <h3 style="margin-bottom: 1.5rem;">Éditeur de code</h3>
                    
                    <div class="editor-tabs" style="display: flex; gap: 0.5rem; margin-bottom: 1rem;">
                        <button class="editor-tab active" data-file="index.html">index.html</button>
                        <button class="editor-tab" data-file="style.css">style.css</button>
                        <button class="editor-tab" data-file="script.js">script.js</button>
                    </div>
                    
                    <div class="editor-content">
                        <div class="editor-line">// Éditez votre code ici</div>
                        <div class="editor-line">// Vos modifications seront visibles après sauvegarde</div>
                        <div class="editor-line">&nbsp;</div>
                        <div class="editor-line">&lt;!-- Exemple de code HTML --&gt;</div>
                        <div class="editor-line">&lt;div class="container"&gt;</div>
                        <div class="editor-line">&nbsp;&nbsp;&lt;h1&gt;Mon Portfolio&lt;/h1&gt;</div>
                        <div class="editor-line">&nbsp;&nbsp;&lt;p&gt;Bienvenue sur mon portfolio professionnel&lt;/p&gt;</div>
                        <div class="editor-line">&lt;/div&gt;</div>
                    </div>
                    
                    <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                        <button class="btn btn-primary" onclick="saveCode()">
                            <i class="fas fa-save"></i>
                            Sauvegarder
                        </button>
                        
                        <button class="btn btn-secondary" onclick="previewCode()">
                            <i class="fas fa-eye"></i>
                            Aperçu
                        </button>
                        
                        <button class="btn btn-secondary" onclick="resetCode()">
                            <i class="fas fa-undo"></i>
                            Réinitialiser
                        </button>
                    </div>
                </div>
            `;
}

function initCodeEditor() {
    // Gestion des onglets de l'éditeur
    document.querySelectorAll('.editor-tab').forEach(tab => {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.editor-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const file = this.getAttribute('data-file');
            loadFileInEditor(file);
        });
    });
}

function loadFileInEditor(file) {
    // Dans une vraie application, vous chargeriez le contenu du fichier depuis le serveur
    showNotification(`Chargement de ${file}...`, 'info');
}

function saveCode() {
    showNotification('Code sauvegardé avec succès', 'success');
}

function previewCode() {
    showNotification('Ouverture de l\'aperçu...', 'info');
}

function resetCode() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser le code ?')) {
        showNotification('Code réinitialisé', 'info');
    }
}

// Fonctions utilitaires
function showDashboard() {
    document.getElementById('dashboard').style.display = 'block';
    document.querySelectorAll('section:not(#dashboard)').forEach(section => {
        section.style.display = 'none';
    });
    document.querySelector('footer').style.display = 'none';
    document.getElementById('authBtn').innerHTML = '<i class="fas fa-tachometer-alt"></i><span>Dashboard</span>';
    window.scrollTo(0, 0);
}

function hideDashboard() {
    document.getElementById('dashboard').style.display = 'none';
    document.querySelectorAll('section:not(#dashboard)').forEach(section => {
        section.style.display = 'block';
    });
    document.querySelector('footer').style.display = 'block';
    document.getElementById('authBtn').innerHTML = '<i class="fas fa-user"></i><span>Espace Pro</span>';
    window.scrollTo(0, 0);
}

function showNotification(message, type = 'info') {
    // Créer une notification
    const notification = document.createElement('div');
    notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: var(--border-radius);
                background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--accent-color)' : 'var(--primary-color)'};
                color: white;
                box-shadow: var(--shadow-dark);
                z-index: 9999;
                animation: slideInLeft 0.3s ease-out;
                display: flex;
                align-items: center;
                gap: 10px;
                max-width: 350px;
            `;

    notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function loadStats() {
    // Ici, vous pourriez charger des statistiques depuis une API
    console.log('Chargement des statistiques...');
}

// Fonctions globales accessibles depuis les boutons
window.addProject = addProject;
window.editProject = editProject;
window.deleteProject = deleteProject;
window.showAddProjectModal = showAddProjectModal;
window.hideAddProjectModal = hideAddProjectModal;
window.addSkill = addSkill;
window.removeSkill = removeSkill;
window.applyTheme = applyTheme;
window.applyCustomTheme = applyCustomTheme;
window.resetTheme = resetTheme;
window.saveCode = saveCode;
window.previewCode = previewCode;
window.resetCode = resetCode;
window.loadDashboardTab = loadDashboardTab;
