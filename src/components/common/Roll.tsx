/**
 * 메뉴 글자가 한 글자씩 위로 굴러 바뀌는 호버 효과.
 * 부모 요소에 `group` 클래스와 aria-label 을 붙여서 쓴다.
 */
export function RollText({ text }: { text: string }) {
  const line = (second: boolean) => (
    <span className={second ? "absolute top-0 left-0 inline-flex" : "inline-flex"} aria-hidden="true">
      {[...text].map((c, i) => (
        <span
          key={i}
          style={{ transitionDelay: `${i * 28}ms` }}
          className={
            "inline-block whitespace-pre transition-transform duration-500 ease-roll motion-reduce:transition-none " +
            (second ? "translate-y-full group-hover:translate-y-0" : "group-hover:-translate-y-full")
          }
        >
          {c}
        </span>
      ))}
    </span>
  );
  return (
    <span className="relative inline-flex overflow-hidden align-top leading-[1.3]">
      {line(false)}
      {line(true)}
    </span>
  );
}
