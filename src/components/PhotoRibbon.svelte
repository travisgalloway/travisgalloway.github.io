<script>
  import { getPhotoLane, photoLabel } from '../lib/photo-lanes';
  import Lightbox from './Lightbox.svelte';

  let { laneIndex = 0, reverse = false, duration = 120 } = $props();

  const photos = $derived(getPhotoLane(laneIndex));
  let lightboxPhoto = $state(null);
</script>

<div class="photo-ribbon" aria-label="Travel photography">
  <div class="track" class:reverse style="animation-duration: {duration}s">
    {#each photos as photo (photo.id)}
      <button
        class="card {photo.orientation}"
        onclick={() => (lightboxPhoto = photo)}
        aria-label={photoLabel(photo)}
      >
        <img src={photo.thumb} alt="" loading="lazy" />
      </button>
    {/each}
    {#each photos as photo (photo.id)}
      <button
        class="card {photo.orientation}"
        onclick={() => (lightboxPhoto = photo)}
        aria-label={photoLabel(photo)}
        aria-hidden="true"
        tabindex="-1"
      >
        <img src={photo.thumb} alt="" loading="lazy" />
      </button>
    {/each}
  </div>
</div>

<Lightbox bind:photo={lightboxPhoto} />

<style>
  .photo-ribbon {
    width: 100%;
    overflow: hidden;
    padding: 0;
  }

  .track {
    display: flex;
    align-items: center;
    gap: 12px;
    width: max-content;
    animation: ribbon-flow linear infinite;
  }

  .track.reverse {
    animation-name: ribbon-flow-reverse;
  }

  .photo-ribbon:hover .track,
  .photo-ribbon:focus-within .track {
    animation-play-state: paused;
  }

  @keyframes ribbon-flow {
    from {
      transform: translateX(-50%);
    }
    to {
      transform: translateX(0);
    }
  }

  @keyframes ribbon-flow-reverse {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  .card {
    flex-shrink: 0;
    border-radius: 8px;
    overflow: hidden;
    padding: 0;
    border: none;
    background: var(--c-border-light);
    cursor: pointer;
    opacity: 0.85;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease,
      opacity 0.2s ease;
  }

  .card:hover {
    transform: scale(1.03);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.14);
    opacity: 1;
    z-index: 2;
  }

  .card:focus-visible {
    outline: 2px solid var(--c-accent);
    outline-offset: 2px;
    opacity: 1;
  }

  .card img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .card.h {
    width: 220px;
    height: 148px;
  }

  .card.v {
    width: 112px;
    height: 148px;
  }

  @media (max-width: 600px) {
    .card.h {
      width: 176px;
      height: 118px;
    }

    .card.v {
      width: 90px;
      height: 118px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .photo-ribbon {
      overflow-x: auto;
    }

    .track {
      animation-play-state: paused;
    }

    .card[aria-hidden='true'] {
      display: none;
    }
  }
</style>
