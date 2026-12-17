"use client";

import { useEffect, useRef } from "react";

/*
 * 테크 솔루션 배경: Dither Tide (WebGL2, 미지원 시 2D 캔버스로 대체).
 * 물결은 계속 흐르고, 마우스가 지나간 자리마다 픽셀이 고운 점으로 흩어지며 바깥으로 퍼진다(약 1.1초 뒤 사라짐).
 * active 일 때만 그린다.
 */

const TN = 16; // 커서 자취 최대 개수 (셰이더 배열 크기와 같아야 함)
const TLIFE = 1.1; // 자취 수명(초)

const VERT = `
void main(){
  gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
}`;

const FRAG = `
precision highp float;
uniform vec2 size;
uniform float t;
uniform vec4 trail[16]; // x,y: 위치(0~1), z: 지난 시간(초), w: 세기
uniform float px; // 흩어지는 도트 한 칸 크기(기기 픽셀)
out vec4 color;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
const float levels[7]=float[7](6.,17.,37.,67.,101.,143.,188.);
const float matrix[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
void main(){
  vec2 xy0=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  vec2 uv0=xy0/size,asp=vec2(size.x/size.y,1.);
  vec2 disp=vec2(0.);float sp=0.;
  for(int i=0;i<16;i++){vec4 T=trail[i];if(T.w<=0.)continue;
    vec2 d=(uv0-T.xy)*asp;float dist=length(d),a=T.z/1.1;
    float rad=.012+T.z*.26,wid=.022+T.z*.07;
    float ring=(exp(-pow((dist-rad)/wid,2.))+.7*exp(-dist*dist/.0018)*(1.-a))*T.w*(1.-a)*(1.-a);
    disp+=d/(dist+.0005)*ring;sp+=ring;}
  sp=min(sp,1.4);
  float on=step(.035,sp);
  vec2 cell=floor(xy0/px),xy=mix(xy0,(cell+.5)*px,on);
  float h1=hash(cell+floor(t*14.)),h2=hash(cell*1.37+3.1+floor(t*9.));
  vec2 uv=xy/size-(disp/asp)*(.02+.07*h1)-(vec2(h1,h2)-.5)*sp*.06;
  float u=uv.x,v=uv.y;
  float p=v+.18*sin(6.*u-t*.54)+.08*cos(10.*u+t*.38)+.09*sin(7.*v+5.*u-t*.48);
  float q=13.*p+3.*u-t*.68+sin(6.*u+3.*v+t*.47);
  float f=.5+.5*cos(q);
  float gloss=.5+.5*sin(9.*u-4.*v+t*.71);
  float l=(1.35*f+3.9*pow(f,8.)+1.1*pow(.5+.5*cos(q*3.+.6),15.)*f)*(.55+.45*gloss);
  ivec2 mc=on>.5?ivec2(cell)%4:ivec2(xy0)%4;
  float threshold=matrix[mc.y*4+mc.x]/16.;
  float light=levels[min(6,int(l+threshold))];
  if(on>.5){if(h2>1.-sp*.2)light=levels[6]*(.75+.25*h1);else if(h1<sp*.22)light=levels[0];}
  float r=length(uv0-vec2(.23,.46))/.42;
  float mask=.34+.19*min(1.,r/.42)+.47*clamp((r-.42)/.58,0.,1.);
  color=vec4(vec3(light*mask/255.),1.);
}`;

type Draw = (t: number) => void;

export function DitherBackground({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let id = 0;
    let last = 0;
    let time = 2.7;
    let dpr = 1;
    let w = 0;
    let h = 0;
    let cw = 0;
    let ch = 0;
    let lost = false;
    const trail: { x: number; y: number; t0: number; s: number }[] = [];
    const tbuf = new Float32Array(TN * 4);
    let lx = -1;
    let ly = -1;
    let lt = 0;
    const on = () => activeRef.current && !document.hidden;

    function renderer(): Draw {
      const gl = canvas!.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false });
      if (!gl) return fallback();
      const program = gl.createProgram()!;
      const shader = (type: number, source: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, "#version 300 es\n" + source);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s) ?? "shader");
        gl.attachShader(program, s);
      };
      shader(gl.VERTEX_SHADER, VERT);
      shader(gl.FRAGMENT_SHADER, FRAG);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program) ?? "link");
      gl.useProgram(program);
      const size = gl.getUniformLocation(program, "size");
      const clock = gl.getUniformLocation(program, "t");
      const trailU = gl.getUniformLocation(program, "trail");
      const pxU = gl.getUniformLocation(program, "px");
      return (t) => {
        gl.viewport(0, 0, w, h);
        gl.uniform2f(size, w, h);
        gl.uniform1f(clock, t);
        gl.uniform4fv(trailU, tbuf);
        gl.uniform1f(pxU, Math.max(1, Math.round(dpr)));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
    }

    // WebGL2 미지원 브라우저: 저해상도 밝기 지도 + 점묘 패턴
    function fallback(): Draw {
      const c = canvas!.getContext("2d", { alpha: false })!;
      const map = document.createElement("canvas");
      const ctx = map.getContext("2d")!;
      const tile = document.createElement("canvas");
      tile.width = tile.height = 4;
      const pen = tile.getContext("2d")!;
      [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].forEach((n, i) => {
        pen.fillStyle = n < 8 ? "black" : "white";
        pen.globalAlpha = Math.abs(n - 7.5) / 58;
        pen.fillRect(i % 4, i >> 2, 1, 1);
      });
      const pattern = c.createPattern(tile, "repeat")!;
      const { sin, cos } = Math;
      const palette = [6, 17, 37, 67, 101, 143, 188, 188];
      return (t) => {
        const W = (map.width = Math.min(w, 480));
        const H = (map.height = Math.min(h, 320));
        const pixels = ctx.createImageData(W, H);
        const data = pixels.data;
        for (let x = 0; x < W; x++) {
          const u = x / W;
          const a = sin(6 * u - t * 0.54);
          const b = cos(10 * u + t * 0.38);
          for (let y = 0; y < H; y++) {
            const v = y / H;
            const p = v + 0.18 * a + 0.08 * b + 0.09 * sin(7 * v + 5 * u - t * 0.48);
            const q = 13 * p + 3 * u - t * 0.68 + sin(6 * u + 3 * v + t * 0.47);
            const f = 0.5 + 0.5 * cos(q);
            const gloss = 0.5 + 0.5 * sin(9 * u - 4 * v + t * 0.71);
            const l = (1.35 * f + 3.9 * f ** 8 + 1.1 * (0.5 + 0.5 * cos(q * 3 + 0.6)) ** 15 * f) * (0.55 + 0.45 * gloss);
            const k = Math.floor(l);
            const i = 4 * (y * W + x);
            const r = Math.hypot(u - 0.23, v - 0.46) / 0.42;
            const mask = 0.34 + 0.19 * Math.min(1, r / 0.42) + 0.47 * Math.max(0, Math.min(1, (r - 0.42) / 0.58));
            data[i] = data[i + 1] = data[i + 2] = (palette[k] + (palette[k + 1] - palette[k]) * (l - k)) * mask;
            data[i + 3] = 255;
          }
        }
        ctx.putImageData(pixels, 0, 0);
        c.drawImage(map, 0, 0, w, h);
        c.globalCompositeOperation = "overlay";
        c.fillStyle = pattern;
        c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = "source-over";
      };
    }

    let draw: Draw;
    try {
      draw = renderer();
    } catch {
      draw = fallback();
    }

    function resize() {
      cw = canvas!.clientWidth;
      ch = canvas!.clientHeight;
      if (!cw || !ch) return;
      dpr = window.devicePixelRatio || 1;
      w = canvas!.width = Math.max(1, Math.round(cw * dpr));
      h = canvas!.height = Math.max(1, Math.round(ch * dpr));
      draw(time);
    }

    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      draw = renderer();
      lost = false;
      cw = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!on() || reduced.matches) return;
      const r = canvas!.getBoundingClientRect();
      if (!r.width) return;
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) {
        lx = -1;
        return;
      }
      const now = performance.now();
      const m = Math.max(r.width, r.height);
      const dist = lx < 0 ? 1 : Math.hypot((x - lx) * r.width, (y - ly) * r.height) / m;
      if (dist < 0.018 && now - lt < 120) return;
      trail.push({ x, y, t0: now, s: Math.min(1, 0.45 + dist * 14) });
      if (trail.length > TN) trail.shift();
      lx = x;
      ly = y;
      lt = now;
    };

    function packTrail(now: number) {
      tbuf.fill(0);
      let k = 0;
      for (let i = trail.length - 1; i >= 0; i--) {
        const T = trail[i];
        const age = (now - T.t0) / 1000;
        if (age > TLIFE) {
          trail.splice(0, i + 1);
          break;
        }
        tbuf[k * 4] = T.x;
        tbuf[k * 4 + 1] = T.y;
        tbuf[k * 4 + 2] = age;
        tbuf[k * 4 + 3] = T.s;
        k++;
      }
    }

    function frame(now: number) {
      id = requestAnimationFrame(frame);
      if (lost || !on()) {
        last = 0;
        return;
      }
      if (canvas!.clientWidth !== cw || canvas!.clientHeight !== ch || Math.round(cw * (window.devicePixelRatio || 1)) !== w) resize();
      if (reduced.matches) {
        if (!last) {
          draw(time);
          last = now;
        }
        return;
      }
      if (now - last >= 1000 / 61) {
        if (last) time += Math.min(0.08, (now - last) / 1000);
        packTrail(now);
        draw(time);
        last = now;
      }
    }

    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    addEventListener("pointermove", onMove, { passive: true });
    id = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(id);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 block size-full bg-night-deep"
    />
  );
}
