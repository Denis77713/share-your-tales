export const FONT_OUTFIT = {
  thin: {
    fontFamily: "Outfit-Thin",
  },
  extraLight: {
    fontFamily: "Outfit-ExtraLight",
  },
  light: {
    fontFamily: "Outfit-Light",
  },
  regular: {
    fontFamily: "Outfit-Regular",
  },
  medium: {
    fontFamily: "Outfit-Medium",
  },
  semiBold: {
    fontFamily: "Outfit-SemiBold",
  },
  bold: {
    fontFamily: "Outfit-Bold",
  },
  extraBold: {
    fontFamily: "Outfit-ExtraBold",
  },
  black: {
    fontFamily: "Outfit-Black",
  },
};
export const FONT_NOKWY = {
  regular: {
    fontFamily: "Nokwy",
  },
} as const;

export type FontOutfitKeys = keyof typeof FONT_OUTFIT;
export type FontNokwyKeys = keyof typeof FONT_NOKWY;
