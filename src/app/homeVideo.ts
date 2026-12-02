/**
 * Homepage background video configuration.
 *
 * Edit this file to change the landing-page film without touching any code.
 *
 * - `landscape` is required and is used on wide screens (16:9 recommended).
 * - `portrait` is optional (9:16 recommended). Leave it as `null` until a
 *   dedicated portrait cut exists: phones then use the landscape video,
 *   cropped around `landscape.focalPoint`.
 * - `focalPoint` is a CSS object-position value ("x% y%"): the point of the
 *   frame that must stay visible when the video is cropped to fill the screen.
 *   "50% 50%" = centre, "30% 50%" = keep the left-of-centre area, etc.
 * - `poster` is the still image shown while the video loads, when autoplay is
 *   blocked, when the visitor prefers reduced motion, or if the video fails.
 *
 * Only the one video that matches the screen's orientation is downloaded.
 */

export type HomeVideoSource = {
  /** Path under /public, e.g. '/video/home-landscape.mp4' */
  src: string
  /** MIME type of the file */
  type: string
  /** Still image under /public, shown before/instead of the video */
  poster: string
  /** CSS object-position, e.g. '50% 50%' */
  focalPoint: string
}

export type HomeVideoConfig = {
  landscape: HomeVideoSource
  portrait: HomeVideoSource | null
  /**
   * Focal point used when the landscape video is shown on a portrait screen
   * (only applies while `portrait` is null).
   */
  portraitFallbackFocalPoint: string
}

export const homeVideo: HomeVideoConfig = {
  landscape: {
    src: '/video/home-landscape.mp4',
    type: 'video/mp4',
    poster: '/video/home-poster-first-frame.jpg',
    focalPoint: '50% 50%',
  },
  // Example, once a 9:16 cut is available:
  // portrait: {
  //   src: '/video/home-portrait.mp4',
  //   type: 'video/mp4',
  //   poster: '/video/home-poster-portrait.jpg',
  //   focalPoint: '50% 50%',
  // },
  portrait: null,
  portraitFallbackFocalPoint: '55% 50%',
}
