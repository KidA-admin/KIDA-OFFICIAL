/*
 * 데스크톱 회사 소개·문의하기: 본문+푸터가 화면 높이보다 크면 전체를 비율대로 축소(zoom)한다.
 * 첫 화면에서 '원래 크기로 그려졌다가 줄어드는' 깜빡임을 막으려고,
 * 같은 계산을 레이아웃의 인라인 스크립트(FIT_SCRIPT)로 화면을 그리기 전에 한 번 먼저 실행한다.
 * 두 구현은 로직이 같아야 한다.
 */
export const FIT_ID = "sub-fit";
export const FIT_FOOTER_ID = "sub-footer";

export function fitZoom(fit: HTMLElement, footer: HTMLElement | null) {
  fit.style.removeProperty("zoom");
  if (innerWidth <= 900 || !footer) return;
  let z = 1;
  for (let i = 0; i < 4; i++) {
    const ft = footer.getBoundingClientRect().bottom;
    const over = ft - innerHeight;
    if (over <= 0.5) break;
    z = Math.max(0.6, z * (1 - over / ft) - 0.002);
    fit.style.setProperty("zoom", z.toFixed(3));
  }
}

export const FIT_SCRIPT = `(function(){var f=document.getElementById("${FIT_ID}"),e=document.getElementById("${FIT_FOOTER_ID}");if(!f||!e||innerWidth<=900)return;var z=1;for(var i=0;i<4;i++){var t=e.getBoundingClientRect().bottom,o=t-innerHeight;if(o<=.5)break;z=Math.max(.6,z*(1-o/t)-.002);f.style.setProperty("zoom",z.toFixed(3))}})()`;
