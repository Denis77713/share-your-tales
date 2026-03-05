import { FONT_NOKWY, FONT_OUTFIT } from './font'

export const TYPOGRAPHY = {
  title_1_regular_55pt: {
    fontSize: 55,
    lineHeight: 55,
    ...FONT_NOKWY.regular,
  },
  title_2_semibold_32pt: {
    fontSize: 32,
    lineHeight: 32,
    ...FONT_OUTFIT.semiBold,
  },
  title_3_semibold_32pt: {
    fontSize: 32,
    lineHeight: 32,
    ...FONT_OUTFIT.semiBold,
  },
  title_4_SemiBold_20pt: {
    fontSize: 20,
    lineHeight: 20,
    ...FONT_OUTFIT.semiBold,
  },

  headline_1_semibold_18pt: {
    fontSize: 18,
    lineHeight: 18,
    ...FONT_OUTFIT.semiBold,
  },
  headline_2_semibold_14pt: {
    fontSize: 14,
    lineHeight: 14,
    ...FONT_OUTFIT.semiBold,
  },
  title_2_Medium_32pt: {
    fontSize: 32,
    lineHeight: 32,
    ...FONT_OUTFIT.medium,
  },

  body_1_medium_18pt: {
    fontSize: 18,
    lineHeight: 18,
    ...FONT_OUTFIT.medium,
  },
  body_2_medium_16pt: {
    fontSize: 16,
    lineHeight: 16,
    ...FONT_OUTFIT.medium,
  },
  body_3_medium_14pt: {
    fontSize: 14,
    lineHeight: 14,
    ...FONT_OUTFIT.medium,
  },
  body_4_regular_18pt: {
    fontSize: 18,
    lineHeight: 20,
    ...FONT_OUTFIT.regular,
  },
  body_5_regular_16pt: {
    fontSize: 16,
    lineHeight: 16,
    ...FONT_OUTFIT.regular,
  },
  body_6_regular_14pt: {
    fontSize: 14,
    lineHeight: 16,
    ...FONT_OUTFIT.regular,
  },

  caption_1_regular_12pt: {
    fontSize: 12,
    lineHeight: 12,
    ...FONT_OUTFIT.regular,
  },
}

export type TypographyKeys = keyof typeof TYPOGRAPHY
