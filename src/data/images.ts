const unsplash = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`

/**
 * Public photographic assets, each verified to resolve with HTTP 200.
 * Data visualisations elsewhere on the page are drawn in code.
 */
export const images = {
  auditorium: unsplash('1489599849927-2ee91cede3ba', 1500),
  projector: unsplash('1478720568477-152d9b164e26', 1200),
  timeline: unsplash('1574717024653-61fd2cf4d44d', 1200),
  clapperboard: unsplash('1485846234645-a62644f84728', 1200),
  dubbing: unsplash('1589903308904-1010c2294adc', 1200),
  condenser: unsplash('1478737270239-2f02b77fc618', 1000),
  boomMic: unsplash('1590602847861-f357a9332bbc', 1000),
  audience: unsplash('1517604931442-7e0c8ed2963c', 1200),
}
