export type Lang = "kr" | "en";

/** 한 문구의 한국어·영어 버전 */
export type Copy = { kr: string; en: string };

export const LANG_COOKIE = "preferred-lang";

export function parseLang(value: string | undefined): Lang {
  return value === "en" ? "en" : "kr";
}
