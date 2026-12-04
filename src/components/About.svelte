<section id="about" class="about">
  <div class="inner">
    <h2>About</h2>
    <div class="content">
      <p>
        I live in Northeast Minneapolis with my beautiful wife and two
        Labradors, Winston and Uma. Winston is a grouchy old man who loves bread
        and tomatoes. Uma was supposed to be a service dog, but failed out of
        training for being too friendly.
      </p>
      <br />
      <p>
        I'm a software engineer who likes to tinker and learn new things. I've
        been drinking the AI kool-aid lately after a few years of working on
        compute platforms. I've also been working on a mapping and travel hobby
        project for what feels like forever. I might finish it someday.
      </p>
      <br />
      <p>
        When I'm not at a screen, I'm usually biking around the city visiting
        taprooms and grabbing a bite to eat, or my wife and I are planning our
        next trip somewhere new.
      </p>
    </div>
  </div>
</section>

<style>
  .about {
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
    margin-bottom: var(--space-md);
    color: var(--c-text);
  }

  .content {
    background: var(--c-surface);
    border: 1px solid var(--c-border-light);
    border-radius: 14px;
    padding: 2rem;
  }

  p {
    font-size: var(--text-body);
    color: var(--c-text-muted);
    line-height: 1.7;
  }

  @media (max-width: 600px) {
    .content {
      padding: 1.5rem;
    }
  }
</style>
