import { profile } from './data.js';
import { renderHero, renderSkills, renderProjects, renderFooter } from './renderer.js';
import { initThemeToggle } from './dom-utils.js';

document.addEventListener('DOMContentLoaded', () => {
    renderHero('hero-render', profile);
    renderSkills('skills-render', profile.skills);
    renderProjects('projects-render', profile.projects);
    renderFooter('footer-render', profile.social);
    initThemeToggle('theme-toggle');
});