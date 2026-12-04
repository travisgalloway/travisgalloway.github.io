<script>
  import Lightbox from "./Lightbox.svelte";

  let lightboxPhoto = $state(null);
</script>

<section class="hero fade-in-up">
  <div class="hero-inner">
    <div class="hero-text">
      <h1 class="name">Travis Galloway</h1>
      <p class="blurb">
        Software engineer in Northeast Minneapolis. I spend my time
        tinkering, traveling, and biking between breweries.
      </p>
      <div class="links">
        <a href="#contact">Connect</a>
      </div>
    </div>
    <button
      class="avatar-btn"
      onclick={() =>
        (lightboxPhoto = {
          full: "/images/profile.jpeg",
          description: "The day my wife discovered portrait mode on iPhone.",
          city: "Havana",
          country: "Cuba",
          countryCode: "CU",
          lat: 23.1136,
          lng: -82.3666,
        })}
      aria-label="View profile photo"
    >
      <img
        src="/images/profile.jpeg"
        alt="Travis Galloway"
        width="200"
        height="200"
        class="hero-avatar"
      />
    </button>
  </div>
</section>

<Lightbox bind:photo={lightboxPhoto} />

<style>
  .hero {
    min-height: 70vh;
    display: flex;
    align-items: center;
    padding: 8.5rem 2rem var(--space-section);
  }

  .hero-inner {
    max-width: var(--max-w);
    width: 100%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2.5rem;
  }

  .hero-text {
    flex: 1;
    min-width: 0;
  }

  .hero-text > * {
    animation: heroReveal 0.65s ease-out both;
  }
  .name {
    animation-delay: 0.05s;
  }
  .blurb {
    animation-delay: 0.14s;
  }
  .links {
    animation-delay: 0.22s;
  }

  @keyframes heroReveal {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  .name {
    font-family: var(--font-display);
    font-size: clamp(2.75rem, 6.5vw, 4.25rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.04em;
    margin-bottom: 1.15rem;
    color: var(--c-text);
  }

  .blurb {
    font-size: var(--text-body);
    line-height: 1.65;
    max-width: 46ch;
    margin-bottom: 1.75rem;
    color: var(--c-text-muted);
    text-wrap: pretty;
  }

  .links {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .links a {
    display: inline-flex;
    align-items: center;
    padding: 0.55rem 1.25rem;
    background: color-mix(in srgb, var(--c-accent) 12%, transparent);
    border-radius: 8px;
    color: var(--c-accent);
    font-weight: 500;
    font-size: var(--text-sm);
    transition: background-color 0.2s ease;
  }

  .links a:hover {
    background: color-mix(in srgb, var(--c-accent) 22%, transparent);
    opacity: 1;
  }

  .avatar-btn {
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    flex-shrink: 0;
    border-radius: 14px;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }

  .avatar-btn:hover {
    transform: scale(1.03);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  }

  .hero-avatar {
    width: 200px;
    height: 200px;
    border-radius: 14px;
    object-fit: cover;
    aspect-ratio: 1 / 1;
    display: block;
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-text > * {
      animation: none;
    }
  }

  @media (max-width: 768px) {
    .hero {
      min-height: auto;
      padding: 7.5rem 2rem var(--space-section);
    }

    .hero-inner {
      gap: 1.75rem;
    }

    .hero-avatar {
      width: 132px;
      height: 132px;
      border-radius: 12px;
    }

    .avatar-btn {
      border-radius: 12px;
    }
  }

  @media (max-width: 520px) {
    .hero {
      padding: 6.5rem 1.25rem var(--space-section);
    }

    .hero-inner {
      flex-direction: column-reverse;
      align-items: flex-start;
      gap: 1.25rem;
    }

    .hero-avatar {
      width: 96px;
      height: 96px;
      border-radius: 10px;
    }

    .avatar-btn {
      border-radius: 10px;
    }

    .blurb {
      margin-bottom: 1.25rem;
    }
  }
</style>
