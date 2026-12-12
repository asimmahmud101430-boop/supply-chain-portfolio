import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const profile = JSON.parse(fs.readFileSync(path.join(root, 'data/portfolio.json'), 'utf8'));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = '<svg class="arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icons = {
  inventory: '<path d="m4 7 8-4 8 4v10l-8 4-8-4V7Zm0 0 8 4 8-4M12 11v10M8 5l8 4"/>',
  demand: '<path d="M4 4v16h16M7 15l4-5 4 2 5-7M16 5h4v4"/>',
  ppic: '<path d="M4 20V9l6 3V8l6 3V4h4v16H4ZM8 16h1m3 0h1m3 0h1"/>',
  location: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  study: '<path d="m3 9 9-5 9 5-9 5-9-5ZM6 11v6c4 3 8 3 12 0v-6M21 9v7"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 11h16"/>'
};
const icon = id => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`;
const head = (title, description, prefix='') => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${prefix}share.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#ffffff"><link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml">
<!-- Set a canonical URL and absolute share-image address when a public host is chosen. -->
<link rel="stylesheet" href="${prefix}apple.css"><script src="${prefix}site.js" defer></script>`;
const nav = (prefix='') => {
  const home = prefix ? `${prefix}index.html` : '';
  const items = `<a href="${home}#projects">Projects</a><a href="${home}#background">About</a><a href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`;
  return `<header class="site-header"><div class="wrap nav-bar">
<a class="skip-link" href="#top">Skip to content</a>
<a class="brand" href="${home || '#top'}"><span class="brand-mark" aria-hidden="true">AO</span>${esc(profile.name)}</a>
<nav class="desktop-nav" aria-label="Main navigation">${items}</nav>
<a class="button button-primary button-small nav-contact" href="${home}#contact">Get in touch</a>
<button class="menu-toggle" type="button" aria-controls="mobile-menu" aria-expanded="false" aria-label="Open navigation"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 7h14M3 13h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
</div><nav id="mobile-menu" class="mobile-menu" aria-label="Mobile navigation" hidden inert>${items}<a class="mobile-contact" href="${home}#contact">Get in touch ${arrow}</a></nav></header>`;
};
const card = project => `<a class="project-card" href="projects/${project.id}.html" aria-labelledby="${project.id}-title" aria-describedby="${project.id}-summary">
<div class="card-top"><span class="project-icon">${icon(project.id)}</span><span class="status">${esc(project.status)}</span></div>
<p class="card-number">Project ${project.number}</p><h3 id="${project.id}-title">${esc(project.title)}</h3>
<p class="card-summary" id="${project.id}-summary">${esc(project.summary)}</p>
<div class="card-details"><span><strong>Proposed tools</strong> · ${esc(project.tools)}</span><span><strong>Planned scope</strong> · ${esc(project.scope)}</span></div>
<span class="card-link">View project plan ${arrow}</span></a>`;

const home = `<!doctype html><html lang="en"><head>${head(profile.name+' — Supply Chain Planning Portfolio','Industrial & Production Engineering student at AUST, interested in Demand Planning, PPIC and Supply Chain Analytics. View my project plans and background.')}</head><body>
${nav()}
<main id="top">
<section class="hero" aria-labelledby="hero-title"><div class="wrap">
<div class="hero-grid"><div class="hero-copy"><p class="eyebrow">Industrial & Production Engineering</p>
<h1 class="hero-name" id="hero-title">Asim Mahmud<br><span>OVI</span></h1>
<p class="hero-intro">An engineering undergraduate preparing for a career in supply chain planning and analytics.</p>
<p class="hero-focus">Demand Planning &nbsp;·&nbsp; PPIC &nbsp;·&nbsp; Supply Chain Analytics</p>
<div class="button-row"><a class="button button-primary" href="#projects">View my projects ${arrow}</a><a class="button button-secondary" href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">View LinkedIn</a></div></div>
<div class="profile-card"><img class="profile-photo" src="assets/asim-profile.webp" alt="${esc(profile.name)} wearing a dark suit and tie" width="238" height="230" fetchpriority="high">
<p class="profile-role">Undergraduate at AUST</p><p class="profile-university">${esc(profile.university)}</p>
<dl class="profile-meta"><div><dt>Current semester</dt><dd>${esc(profile.stage)}</dd></div><div><dt>Expected graduation</dt><dd>${esc(profile.graduation)}</dd></div></dl></div></div>
<div class="hero-academic"><span>${icon('location')}${esc(profile.location)}</span><span>${icon('study')}Industrial & Production Engineering</span><span>${icon('calendar')}Expected graduation · ${esc(profile.graduation)}</span></div>
</div></section>
<section class="projects-section" id="projects" aria-labelledby="projects-title"><div class="wrap">
<div class="section-heading"><p class="eyebrow">Project portfolio</p><h2 class="section-title" id="projects-title">Planning, from demand<br>to production.</h2><p class="section-description">Three planned case studies in inventory, forecasting and production. Each outlines the business question, data, method and intended deliverables.</p></div>
<div class="project-grid">${profile.projects.map(card).join('\n')}</div>
</div></section>
<section class="about-section" id="background" aria-labelledby="about-title"><div class="wrap about-layout">
<div><p class="eyebrow">About me</p><h2 class="section-title" id="about-title" style="margin-top:1rem">Engineering &<br>supply chain.</h2>
<p class="about-intro">I study Industrial & Production Engineering at AUST. My career interests are demand planning, production planning and inventory control, and supply chain analytics.</p>
<div class="education-block"><h3>${esc(profile.university)}</h3><p>${esc(profile.department)}<br>${esc(profile.stage)}</p><p class="education-date">Expected graduation · ${esc(profile.graduation)}</p></div></div>
<div class="about-right"><div><h3 class="subheading">Leadership & involvement</h3>${profile.roles.map(role=>`<div class="role"><h4>${esc(role.title)}</h4><p>${esc(role.organization)}</p></div>`).join('')}</div>
<div><h3 class="subheading">Current tools</h3><ul class="skill-list">${profile.skills.map(skill=>`<li>${esc(skill.name)}<span class="skill-level">${esc(skill.level)}</span></li>`).join('')}</ul><p class="skills-note">I’m at a basic level with both tools. The project plans describe the analysis skills I intend to develop next.</p></div></div>
</div></section>
</main>
<footer class="contact-section" id="contact" aria-labelledby="contact-title"><div class="wrap"><div class="contact-top">
<div><p class="eyebrow">Contact</p><h2 id="contact-title">Let’s talk<br>supply chain.</h2></div>
<div><p class="contact-description">I’m interested in internship opportunities in Demand Planning, Production Planning & Inventory Control, and Supply Chain Analytics.</p>
<div class="button-row"><a class="button button-primary" href="mailto:${esc(profile.email)}">Email Asim ${arrow}</a><a class="button button-secondary" href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">View LinkedIn</a></div>
<a class="contact-email" href="mailto:${esc(profile.email)}">${esc(profile.email)} ${arrow}</a></div></div>
<div class="footer-bottom"><span>© 2026 <strong>${esc(profile.name)}</strong></span><span>${esc(profile.location)} · Industrial & Production Engineering</span></div>
</div></footer></body></html>`;

fs.writeFileSync(path.join(root, 'index.html'), home);
fs.mkdirSync(path.join(root, 'projects'), {recursive:true});
fs.mkdirSync(path.join(root, 'project-briefs'), {recursive:true});
for (const project of profile.projects) {
  const page = `<!doctype html><html lang="en"><head>${head(project.fullTitle+' — '+profile.name,project.summary,'../')}</head><body>${nav('../')}
<main class="case-main" id="top"><div class="wrap"><div class="case-header"><a class="text-link breadcrumb" href="../index.html#projects">${arrow}All projects</a>
<div class="case-heading"><div class="case-title-row"><p class="eyebrow">Project ${project.number} · ${esc(project.category)}</p><span class="status">${esc(project.status)}</span></div>
<h1>${esc(project.fullTitle)}</h1><p class="case-question">${esc(project.question)}</p></div>
<dl class="case-meta"><div><dt>Focus</dt><dd>${esc(project.category)}</dd></div><div><dt>Proposed tools</dt><dd>${esc(project.tools)}</dd></div><div><dt>Planned scope</dt><dd>${esc(project.scope)}</dd></div><div><dt>Learning effort estimate</dt><dd>${esc(project.effort)}</dd></div></dl></div>
<div class="case-body"><div><div class="case-flow" aria-label="Planned analysis workflow">${project.flow.map((value,i)=>(i?'<span class="flow-arrow" aria-hidden="true">→</span>':'')+'<span>'+esc(value)+'</span>').join('')}</div>
<section aria-labelledby="data-title"><h2 id="data-title">Data & assumptions</h2><p>${esc(project.data)}</p>${project.sourceUrl?`<a class="text-link" href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer">View ${esc(project.source)} dataset ${arrow}</a>`:''}</section>
<section aria-labelledby="method-title"><h2 id="method-title">Planned approach</h2><ol class="case-steps">${project.steps.map(([title,body])=>`<li><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`).join('')}</ol></section>
<section aria-labelledby="checks-title"><h2 id="checks-title">Validation</h2><p>${esc(project.validation)}</p></section>
<section aria-labelledby="limits-title"><h2 id="limits-title">Limitations</h2><p>${esc(project.limits)}</p></section>
</div><aside class="case-aside" aria-label="Project deliverables and status"><section><h2>Intended measures</h2><ul>${project.measures.map(value=>'<li>'+esc(value)+'</li>').join('')}</ul></section>
<section><h2>Planned deliverables</h2><ul>${project.deliverables.map(value=>'<li>'+esc(value)+'</li>').join('')}</ul></section>
<section><h2>Project status</h2><p>This is a project plan. Analysis, dashboards and measured findings have not been completed.</p><a class="button button-secondary" href="../project-briefs/${project.id}.md" download>Download project brief ${arrow}</a></section>
</aside></div></div></main>
<footer class="case-footer"><div class="wrap"><a href="../index.html">${esc(profile.name)}</a><a href="mailto:${esc(profile.email)}">Email Asim</a><a href="${esc(profile.linkedin)}" target="_blank" rel="noopener noreferrer">View LinkedIn</a></div></footer></body></html>`;
  fs.writeFileSync(path.join(root, 'projects', project.id+'.html'), page);
  fs.writeFileSync(path.join(root, 'project-briefs', project.id+'.md'), `# ${project.fullTitle}\n\nOwner: ${profile.name}\nStatus: Planned\n\n${project.question}\n\n## Scope\n\n${project.scope}\nProposed tools: ${project.tools}\nLearning effort estimate: ${project.effort}\n\n## Data\n\n${project.data}\n\nSource: ${project.source}${project.sourceUrl?' — '+project.sourceUrl:''}\n\n## Steps\n\n${project.steps.map(([title,body],i)=>`${i+1}. **${title}:** ${body}`).join('\n\n')}\n\n## Intended measures\n\n${project.measures.map(value=>'- '+value).join('\n')}\n\n## Planned deliverables\n\n${project.deliverables.map(value=>'- '+value).join('\n')}\n\n## Validation\n\n${project.validation}\n\n## Limitations\n\n${project.limits}\n\nNo analysis results or measured improvements are claimed at this stage.\n`);
}
fs.writeFileSync(path.join(root, 'PORTFOLIO_BLUEPRINT.md'), `# ${profile.name} — Supply Chain Portfolio\n\n## Profile\n\n- University: ${profile.university}\n- Department: ${profile.department}\n- Stage: ${profile.stage}\n- Expected graduation: ${profile.graduation}\n- Focus: Demand Planning, Production Planning & Inventory Control, Supply Chain Analytics\n- Confirmed tools: ${profile.skills.map(skill=>skill.name+' ('+skill.level+')').join('; ')}\n- LinkedIn: ${profile.linkedin}\n- Email: ${profile.email}\n\n## Leadership\n\n${profile.roles.map(role=>'- '+role.title+' — '+role.organization).join('\n')}\n\n## Design\n\nApple-design direction: system typography, white and light-gray surfaces, blue actions, a translucent navigation bar, natural content height and an interruptible mobile navigation spring. All three accessibility preferences for motion, transparency and contrast are supported.\n\n## Projects\n\n${profile.projects.map(project=>`### ${project.fullTitle}\n\nStatus: ${project.status}\n\n${project.question}\n\nScope: ${project.scope}\n\nProposed tools: ${project.tools}\n\nEffort estimate: ${project.effort}\n\n[View plan](projects/${project.id}.html) · [Download brief](project-briefs/${project.id}.md)`).join('\n\n')}\n\n## Future inputs\n\nAn original headshot, CV, hosting account, actual project files and role dates can be added when supplied. All projects remain planned. No public deployment has been performed.\n`);
console.log('Built Apple-style portfolio for '+profile.name+': home, three project plans and three briefs.');
