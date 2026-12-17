/** 조건부 className 합치기: cx("a", on && "b") */
export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/*
 * 여러 곳에서 반복되는 Tailwind 조합.
 * 왼쪽에서 오른쪽으로 그어지는 밑줄: 마우스를 올리면 왼쪽부터 그어지고, 떼면 오른쪽으로 빠진다.
 */
const UNDERLINE_BASE =
  "relative after:absolute after:inset-x-0 after:-bottom-px after:h-[1.5px] after:bg-current after:origin-right after:scale-x-0 after:transition-transform after:duration-400 after:ease-swift";

/** 자기 자신에 마우스를 올리면 밑줄 */
export const underlineSelf = `${UNDERLINE_BASE} hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100`;

/** 부모(group)에 마우스를 올리면 밑줄 */
export const underlineGroup = `${UNDERLINE_BASE} group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100`;

/** 항상 그어진 밑줄 (현재 페이지 메뉴) */
export const underlineOn = `${UNDERLINE_BASE} after:origin-left after:scale-x-100`;

/** 링크 옆 ↗ 아이콘: 부모(group)에 마우스를 올리면 살짝 오른쪽 위로 */
export const extIconGroup =
  "shrink-0 opacity-80 transition-[translate,opacity] duration-300 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100";
