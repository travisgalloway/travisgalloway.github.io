<script>
  const links = [
    {
      name: 'GitHub',
      logo: '/images/github.svg',
      href: 'https://github.com/travisgalloway',
      display: 'github.com/travisgalloway',
    },
    {
      name: 'LinkedIn',
      logo: '/images/linkedin.svg',
      href: 'https://linkedin.com/in/travis-galloway',
      display: 'linkedin.com/in/travis-galloway',
    },
  ];
</script>

<section id="contact" class="contact">
  <div class="inner">
    <h2>Connect</h2>
    <div class="link-grid">
      {#each links as link (link.href)}
        <a
          class="link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={link.logo}
            alt="{link.name} logo"
            width="36"
            height="36"
            class="link-logo"
          />
          <div class="link-info">
            <h3>{link.name}</h3>
            <p>{link.display}</p>
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<footer>
  <div class="inner">
    <span>&copy; {new Date().getFullYear()} Travis Galloway</span>
  </div>
</footer>

<style>
  .contact {
    padding: var(--space-section) 2rem;
  }

  .contact .inner {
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

  .link-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .link {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem 1.75rem;
    background: var(--c-surface);
    border: 1px solid var(--c-border-light);
    border-radius: 14px;
    transition:
      border-color 0.2s ease,
      transform 0.2s ease;
  }

  .link:hover {
    border-color: var(--c-border);
    transform: translateY(-2px);
    opacity: 1;
  }

  .link-logo {
    border-radius: 6px;
    flex-shrink: 0;
  }

  h3 {
    font-family: var(--font-display);
    font-size: var(--text-body);
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--c-text);
    margin-bottom: 0.15rem;
  }

  a {
    color: inherit;
  }

  p {
    font-size: var(--text-sm);
    color: var(--c-text-muted);
    line-height: 1.5;
  }

  footer {
    padding: var(--space-md) 2rem;
    border-top: 1px solid var(--c-border-light);
  }

  footer .inner {
    max-width: var(--max-w);
    margin: 0 auto;
  }

  footer span {
    font-size: var(--text-sm);
    font-variant-numeric: tabular-nums;
    color: var(--c-text-muted);
  }

  @media (max-width: 640px) {
    .link-grid {
      grid-template-columns: 1fr;
    }

    .link {
      padding: 1.25rem 1.5rem;
    }
  }
</style>
