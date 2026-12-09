// Add real recordings here using an imported .asset.json pointer's .url.
// Each clip must show this exact step. Captions are WebVTT asset URLs.
import type { Lang } from "./translations";
export interface TutorialMedia {
  src: string;
  captions?: Partial<Record<Lang, string>>;
}
export const TUTORIAL_MEDIA: Record<string, Record<number, TutorialMedia>> = {};