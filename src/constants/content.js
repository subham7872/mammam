/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const SPECIAL_DATE = '2025-08-13T23:34:00'; // Updated per user request

/**
 * Image file stems under `public/images/` (no extension).
 * `LocalImage` tries .jpg, .jpeg, .png, .webp (and common uppercase).
 */
export const IMAGE_COUPLE_STEM = 'couple-photo';
/** Full-screen photo in the modal after “YES, FOREVER” (e.g. mammam9.jpeg → stem `mammam9`). */
export const IMAGE_PROPOSAL_YES_STEM = 'mammam9';
/** Numbered gallery / polaroid / slideshow files: mammam1 … mammam20 */
export const imageNumericStem = (n) => `mammam${n}`;

/**
 * When true, every gallery + polaroid card uses IMAGE_GRID_SHARED_STEM (same photo everywhere).
 * Keep `false` so each card uses its own file (mammam1 … mammam20). Proposal modal always uses IMAGE_PROPOSAL_YES_STEM separately.
 */
export const IMAGE_GRID_USE_SHARED_STEM = false;
export const IMAGE_GRID_SHARED_STEM = IMAGE_PROPOSAL_YES_STEM;

/** Path base (no extension) for a gallery / polaroid slot (not slideshow — see slideshowBackgroundPathBase). */
export const imageGridPathBase = (slotNumber) =>
  IMAGE_GRID_USE_SHARED_STEM ? `/images/${IMAGE_GRID_SHARED_STEM}` : `/images/${imageNumericStem(slotNumber)}`;

export const GALLERY_CAPTIONS = [
  'Our first beautiful moment',
  'That magical laugh of yours',
  'The day my world changed',
  'Us against the world',
  'My favorite view is you',
  'Pure bliss in your arms',
  'Every sunset is better with you',
  'The girl who stole my heart',
  'Mammam & Subham: Forever',
  'Your smile is my home',
  'Hand in hand, heart to heart',
  'The way you make me feel',
  'Our second coffee date',
  'Looking forward to our future',
  'The light of my life',
  'Always and forever you',
  'My beautiful Mammam',
  'The best part of my day',
  'Walking through life with you',
  'The love of my life',
];

export const REASONS = [
  {
    icon: 'Heart',
    title: 'Your Kindness',
    text: 'The way you care for everyone around you makes me fall for you every single day.',
  },
  {
    icon: 'Smile',
    title: 'Your Smile',
    text: "It's the brightest thing in my life, capable of turning any bad day into a masterpiece.",
  },
  {
    icon: 'Star',
    title: 'Our Connection',
    text: 'From the first moment we spoke, I knew there was something magical between us.',
  },
  {
    icon: 'Moon',
    title: 'The Support',
    text: "You've been my rock through every high and low, never letting go of my hand.",
  },
  {
    icon: 'Sun',
    title: 'Our Future',
    text: "I can't imagine a single day without you by my side, building our dreams together.",
  },
];

export const SLIDESHOW_QUOTES = [
  'In all the world, there is no heart for me like yours.',
  'I have found the one whom my soul loves.',
  'Every love story is beautiful, but ours is my favorite.',
  'Whatever our souls are made of, yours and mine are the same.',
];

/** Background photos for the slideshow (public/images/love1.jpeg … love4.png, etc.). */
export const SLIDESHOW_IMAGE_STEMS = ['love1', 'love2', 'love3', 'love4'];

export const slideshowBackgroundPathBase = (slideIndex) =>
  `/images/${SLIDESHOW_IMAGE_STEMS[slideIndex % SLIDESHOW_IMAGE_STEMS.length]}`;

export const LETTER_TEXT = `My Dearest Mammam,

From the moment you entered my life, everything changed. You brought a color and warmth I never knew existed. Every laugh we share, every quiet moment we spend together, is a treasure I hold close to my heart.

You are my best friend, my confidant, and my greatest adventure. I've realized that home isn't a place, it's a person—and for me, that person is you. 

I want to spend the rest of my life making you smile, supporting your dreams, and loving you with everything I have. 

With all my love,
Subham`;

export const SCRAPBOOK_CAPTIONS = [
  'The first hello...',
  'Adventure awaits!',
  'Our little secret spot.',
  'Happy times ✨',
  'Always you.',
  'Our journey starts here.',
  'Laughing together',
  'Sweet moments',
  'The way you look at me',
  'Coffee dates',
  'Sunset strolls',
  'Your hand in mine',
  'Midnight talks',
  'The best days',
  'Forever to go',
];

/** Legacy export — real fallback is `/images/placeholder.svg` (see LocalImage). */
export const PLACEHOLDER_PHOTO = '/images/placeholder.svg';
