<script>
  const schools = [
    {
      name: 'University of Minnesota',
      logo: '/images/umn.svg',
      degree: 'MS Software Engineering',
      location: 'Minneapolis',
    },
    {
      name: 'University of Idaho',
      logo: '/images/uidaho.png',
      degree: 'BA Political Science',
      location: 'Moscow',
    },
  ];
</script>

<section id="education" class="education">
  <div class="inner">
    <h2>Education</h2>
    <div class="school-grid">
      {#each schools as school (school.name)}
        <div class="school">
          <img
            src={school.logo}
            alt="{school.name} logo"
            width="36"
            height="36"
            class="school-logo"
          />
          <div class="school-info">
            <h3>{school.name}</h3>
            <p>{school.degree} &middot; {school.location}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .education {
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

  .school-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .school {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem 1.75rem;
    background: var(--c-surface);
    border: 1px solid var(--c-border-light);
    border-radius: 14px;
  }

  .school-logo {
    border-radius: 6px;
    flex-shrink: 0;
  }

  h3 {
    font-family: var(--font-display);
    font-size: var(--text-body);
    font-weight: 600;
    letter-spacing: -0.01em;
    margin-bottom: 0.15rem;
  }

  p {
    font-size: var(--text-sm);
    color: var(--c-text-muted);
    line-height: 1.5;
  }

  @media (max-width: 640px) {
    .school-grid {
      grid-template-columns: 1fr;
    }

    .school {
      padding: 1.25rem 1.5rem;
    }
  }
</style>
