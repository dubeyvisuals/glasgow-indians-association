/**
 * How strongly a card's colour covers its background photo.
 * tests/contrast.test.ts uses these numbers to prove the text stays readable,
 * so run the tests after changing them.
 */
export const cardFade = {
  /** Cover behind the text, from 0 (none) to 1 (solid colour). */
  text: 0.6,
  /** Cover at the top of the card, where the photo shows best. */
  top: 0.1,
  /** Behind the text on dark cards, the photo is dimmed to this brightness. */
  darkPhoto: 0.6,
  /** Behind the text on light cards, this much of the photo is kept and the rest is white. */
  lightPhoto: 0.6,
};

export const cardTones = {
  navy: "dark",
  saltire: "dark",
  green: "dark",
  saffron: "light",
  marigold: "light",
} as const;

export type CardTone = keyof typeof cardTones;
