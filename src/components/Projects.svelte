<script>
  const projects = [
    {
      name: 'Geog',
      logo: '/images/geog.svg',
      description:
        'Maps and places APIs built on open data. Free to start, affordable to scale.',
      link: 'https://geog.dev/',
      linkLabel: 'Visit geog.dev',
    },
  ];
</script>

<section id="projects" class="projects">
  <div class="inner">
    <h2>Projects</h2>
    {#each projects as project (project.name)}
      <article class="project-feature">
        <div class="project-copy">
          <div class="project-header">
            <img
              src={project.logo}
              alt="{project.name} logo"
              width="36"
              height="36"
              class="project-logo"
            />
            <h3>{project.name}</h3>
          </div>
          <p>{project.description}</p>
          {#if project.link}
            <a
              class="project-cta"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.linkLabel}
              <span aria-hidden="true">&rarr;</span>
            </a>
          {/if}
        </div>
        <div class="project-visual" aria-hidden="true">
          <svg viewBox="0 0 360 200" fill="none" class="topo-svg">
            <rect width="360" height="200" rx="10" fill="var(--c-surface)" />
            <g stroke="var(--c-border)" stroke-width="1" opacity="0.65">
              <path
                d="M-20 160 C 60 120, 120 180, 200 130 C 260 95, 310 135, 380 90"
              />
              <path
                d="M-20 130 C 70 90, 135 145, 210 100 C 275 65, 320 100, 380 60"
              />
              <path
                d="M-20 100 C 80 60, 145 110, 220 70 C 285 35, 330 65, 380 30"
              />
              <path
                d="M-20 70 C 90 30, 155 75, 230 40 C 295 10, 340 35, 380 5"
              />
            </g>
            <g stroke="var(--c-accent)" stroke-width="1.25" opacity="0.4">
              <circle cx="210" cy="100" r="42" stroke-dasharray="4 4" />
              <circle cx="210" cy="100" r="18" />
            </g>
            <circle cx="210" cy="100" r="5" fill="var(--c-accent)" />
            <circle cx="115" cy="128" r="3.5" fill="var(--c-pin-travel)" />
            <circle cx="285" cy="72" r="3.5" fill="var(--c-pin-photo)" />
          </svg>
        </div>
      </article>
    {/each}
  </div>
</section>

<style>
  .projects {
    padding: var(--space-section) 2rem;
  }

  .inner {
    max-width: var(--max-w);
    margin: 0 auto;
  }

  h2 {
    font-family: var(--font-display);
    font-size: var(--text-heading);
    font-weight: 600;
    letter-spacing: -0.02em;
    margin-bottom: var(--space-lg);
    color: var(--c-text);
  }

  .project-feature {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 2.5rem;
    align-items: center;
    padding: 2rem;
    background: var(--c-surface);
    border: 1px solid var(--c-border-light);
    border-radius: 14px;
  }

  .project-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.85rem;
  }

  .project-logo {
    border-radius: 6px;
    flex-shrink: 0;
  }

  h3 {
    font-family: var(--font-display);
    font-size: var(--text-body);
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--c-text);
  }

  p {
    font-size: var(--text-body);
    color: var(--c-text-muted);
    line-height: 1.65;
    max-width: 42ch;
    margin-bottom: 1.5rem;
  }

  .project-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.55rem 1.15rem;
    background: color-mix(in srgb, var(--c-accent) 12%, transparent);
    border-radius: 8px;
    color: var(--c-accent);
    font-weight: 500;
    font-size: var(--text-sm);
    transition: background-color 0.2s ease;
  }

  .project-cta:hover {
    background: color-mix(in srgb, var(--c-accent) 22%, transparent);
    opacity: 1;
  }

  .project-visual {
    border: 1px solid var(--c-border-light);
    border-radius: 10px;
    overflow: hidden;
  }

  .topo-svg {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (max-width: 768px) {
    .project-feature {
      grid-template-columns: 1fr;
      gap: 1.75rem;
      padding: 1.5rem;
    }
  }
</style>
