/**
 * Centralized Media Asset Manifest.
 * Maps actual inspected Google Flow video scenes and generated heritage artwork
 * to semantic website sections so assets can be swapped without touching components.
 *
 * Inventory audit notes (all web copies encoded 720x1280 H.264 Main@3.1 faststart, silent `-an`):
 * - videos/scene 1.mp4 -> public/videos/scene-1.mp4 (4.01s, 720x1280, 9:16, 0.76 MB)
 * - videos/scene 2.mp4 (replaced by Palace_arch_title_reveal_fbeb08c6_1080p.mp4) -> public/videos/scene-2.mp4 (5.00s, 720x1280, 9:16, 1.45 MB, -an)
 * - videos/scene 3.mp4 -> exact SHA-256 duplicate of scene 2.mp4 (769C0CC5DE42); skipped
 * - videos/scene 4.mp4 -> public/videos/scene-4.mp4 (5.01s, 720x1280, 9:16, 1.37 MB)
 * - videos/scene 5.mp4 -> public/videos/scene-5.mp4 (7.02s, 720x1280, 9:16, 1.77 MB)
 * - videos/scene 6.mp4 -> public/videos/scene-6.mp4 (5.01s, 720x1280, 9:16, 1.01 MB)
 * - videos/scene 7.mp4 -> public/videos/scene-7.mp4 (5.03s, 720x1280, 9:16, 1.44 MB)
 * - videos/scene 8.mp4 -> public/videos/scene-8.mp4 (6.02s, 720x1280, 9:16, 1.20 MB)
 * - public/audio/ambience.mp3 -> seamless crossfaded 128k stereo MP3 from scenes 8/4/5 (15.64s, 245.9 KB)
 */

export type VideoAssetKey =
  | "opening"
  | "hero"
  | "blessings"
  | "formalInvitation"
  | "bhojan"
  | "venue"
  | "hosts";

export interface VideoAsset {
  key: VideoAssetKey;
  src: string;
  originalSource: string;
  poster: string;
  width: number;
  height: number;
  aspectRatio: "9/16";
  durationSec: number;
  loop: boolean;
  priority: boolean;
  hasBakedText: false;
  ariaDescription: string;
}

export const IMAGE_ASSETS = {
  ganeshaMedallion: "/images/ganesha-medallion.webp",
  heroJharokha: "/images/hero-jharokha-bg.webp",
  palaceAlcove: "/images/palace-alcove-bg.webp",
  venueEntrance: "/images/venue-palace-entrance.webp",
  whatsappOgCard: "/images/whatsapp-og-card.jpg",
} as const;

export const VIDEO_ASSETS: Record<VideoAssetKey, VideoAsset> = {
  opening: {
    key: "opening",
    src: "/videos/scene-1.mp4",
    originalSource: "videos/scene 1.mp4",
    poster: IMAGE_ASSETS.ganeshaMedallion,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 4.01,
    loop: true,
    priority: true,
    hasBakedText: false,
    ariaDescription:
      "Traditional glowing brass diya rack-focusing to golden Lord Ganesha seated on a lotus inside a warm ivory jharokha arch",
  },
  hero: {
    key: "hero",
    src: "/videos/scene-2.mp4",
    originalSource: "Palace_arch_title_reveal_fbeb08c6_1080p.mp4",
    poster: IMAGE_ASSETS.heroJharokha,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 5.0,
    loop: true,
    priority: true,
    hasBakedText: false,
    ariaDescription:
      "Symmetrical royal Gujarati marble jharokha arch adorned with marigold toran, jasmine strings, blush roses, hanging brass bells, and a radiant golden Om centerpiece",
  },
  blessings: {
    key: "blessings",
    src: "/videos/scene-4.mp4",
    originalSource: "videos/scene 4.mp4",
    poster: IMAGE_ASSETS.palaceAlcove,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 5.01,
    loop: true,
    priority: false,
    hasBakedText: false,
    ariaDescription:
      "Dew-kissed blush rose revealing a serene golden jharokha sanctuary framed by marigold, jasmine, and hanging bells",
  },
  formalInvitation: {
    key: "formalInvitation",
    src: "/videos/scene-5.mp4",
    originalSource: "videos/scene 5.mp4",
    poster: IMAGE_ASSETS.palaceAlcove,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 7.02,
    loop: true,
    priority: false,
    hasBakedText: false,
    ariaDescription:
      "Handmade ivory parchment card with antique gold scalloped filigree, blush roses, marigold corners, and a warm golden light sweep",
  },
  bhojan: {
    key: "bhojan",
    src: "/videos/scene-6.mp4",
    originalSource: "videos/scene 6.mp4",
    poster: IMAGE_ASSETS.palaceAlcove,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 5.01,
    loop: true,
    priority: false,
    hasBakedText: false,
    ariaDescription:
      "Royal Gujarati festive brass thali framed by tall carved brass peacock diyas inside a sunlit marble courtyard",
  },
  venue: {
    key: "venue",
    src: "/videos/scene-7.mp4",
    originalSource: "videos/scene 7.mp4",
    poster: IMAGE_ASSETS.venueEntrance,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 5.03,
    loop: true,
    priority: false,
    hasBakedText: false,
    ariaDescription:
      "Cinematic glide down a rose-petal-strewn royal palace walkway lined with glowing brass diyas and marigold-draped pillars",
  },
  hosts: {
    key: "hosts",
    src: "/videos/scene-8.mp4",
    originalSource: "videos/scene 8.mp4",
    poster: IMAGE_ASSETS.heroJharokha,
    width: 720,
    height: 1280,
    aspectRatio: "9/16",
    durationSec: 6.02,
    loop: true,
    priority: false,
    hasBakedText: false,
    ariaDescription:
      "Royal ivory and deep maroon heritage parchment border with top golden lotus motif and corner blush rose and marigold blooms",
  },
};
