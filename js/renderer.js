export const renderHero = (containerId, data) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const initials = `${data.firstName.charAt(0)}${data.lastName.charAt(0)}`;
    container.innerHTML = `
        <div class="hero-card">
            <div class="profile-avatar-placeholder">${initials}</div>
            <p class="role-tag">${data.role}</p>
            <h1>${data.firstName} ${data.lastName}</h1>
            <p class="bio-text">${data.bio}</p>
            <div class="background-mini">
                <i class="fas fa-history"></i>
                <span>${data.background}</span>
            </div>
        </div>
    `;
};

export const renderSkills = (containerId, skills) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = skills.map(skill => `
        <div class="skill-pill" style="--skill-color: ${skill.color}">
            <i class="${skill.icon}"></i>
            <span>${skill.name}</span>
        </div>
    `).join('');
};

export const renderProjects = (containerId, projects) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = projects.map(p => `
        <article class="project-card">
            <div class="project-icon"><i class="${p.icon}"></i></div>
            <div class="project-info">
                <h3>${p.title}</h3>
                <p style="color: var(--text-muted); margin: 5px 0 15px;">${p.description}</p>
                <div class="project-tags">
                    ${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
                <a href="${p.link}" target="_blank" class="project-link">Ver Código en GitHub →</a>
            </div>
        </article>
    `).join('');
};

export const renderFooter = (containerId, social) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = `
        <div class="social-links">
            ${social.map(s => `
                <a href="${s.url}" 
                   target="_blank" 
                   class="${s.class}" 
                   title="${s.name}">
                    <i class="${s.icon}"></i>
                </a>`).join('')}
        </div>
        <p style="color: var(--text-muted); font-size: 0.9rem;">© 2025 Franco Valdivia | Mendoza, Argentina</p>
    `;
};