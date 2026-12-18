import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/**
 * Molten Ink 3D-Shaded WebGL Motion Engine — upgraded for InteractUp with:
 * - Real heightfield normal estimation from the metaball scalar field
 * - Soft cast drop shadows beneath floating liquid ink + recessed window lip shadow
 * - Blinn-Phong wet specular highlights + Fresnel studio rim bounce
 * - Thin-film iridescent chrome refraction wherever ink crosses typography
 * - Replayable navy shader intro (listen for `mit-replay-loader` event)
 * - Mouse velocity-reactive satellite droplets for rich tactile feedback
 */

export const MOLTEN_TILES = [
  '#ff4b3a',
  '#9ff27a',
  '#ff6a1a',
  '#c9a7ff',
  '#4aa3ff',
  '#ffc2a1',
  '#ff8fd0',
  '#3fe0c5',
  '#ffb000',
  '#8ad1ff',
  '#ff4b3a',
  '#9ff27a',
];

export const MOLTEN_TILES_DARK = [
  '#991b1b',
  '#14532d',
  '#9a3412',
  '#4c1d95',
  '#1e3a8a',
  '#831843',
  '#115e59',
  '#713f12',
  '#7c2d12',
  '#1e40af',
  '#991b1b',
  '#14532d',
];

export const REPLAY_LOADER_EVENT = 'mit-replay-loader';
const LOADER_SESSION_KEY = 'interactup_molten_loader_seen_v2';

export function triggerMoltenLoaderReplay() {
  try {
    sessionStorage.removeItem(LOADER_SESSION_KEY);
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(REPLAY_LOADER_EVENT));
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const span = (t: number, ab: [number, number]) => clamp01((t - ab[0]) / (ab[1] - ab[0]));
const easeOut3 = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut3 = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TIMELINE = {
  loaderOut: [2.25, 2.7] as [number, number],
  heroIn: 2.3,
  scriptWrite: [2.6, 3.5] as [number, number],
  swoosh: [2.55, 3.75] as [number, number],
  badgeIn: [2.75, 3.35] as [number, number],
};
const LOADER_END = TIMELINE.loaderOut[1];

function swooshAt(u: number): [number, number] {
  const P: [number, number][] = [
    [0.24, 0.06],
    [0.54, 0.42],
    [0.86, 0.58],
    [0.72, 0.96],
    [0.44, 0.67],
    [0.18, 0.56],
    [0.02, 0.86],
  ];
  const s = clamp01(u) * (P.length - 1);
  const i = Math.min(P.length - 2, Math.floor(s));
  const f = s - i;
  const p0 = P[Math.max(0, i - 1)];
  const p1 = P[i];
  const p2 = P[i + 1];
  const p3 = P[Math.min(P.length - 1, i + 2)];
  const cr = (a: number, b: number, c: number, d: number) =>
    0.5 *
    (2 * b +
      (-a + c) * f +
      (2 * a - 5 * b + 4 * c - d) * f * f +
      (-a + 3 * b - 3 * c + d) * f * f * f);
  return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])];
}

function inkLife(age: number, hold: number) {
  if (age < hold) return 1;
  const k = (age - hold) / 0.36;
  return k >= 1 ? 0 : 1 - k * k;
}

// ---------------------------------------------------------------------------
// 3D-Shaded WebGL Shaders with Heightfield Normals, Specular, Fresnel & Shadows

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const INK_FRAG = [
  'precision highp float;',
  'uniform vec2 uRes;uniform float uDpr;uniform vec3 uPts[64];uniform int uCount;uniform float uTime;',
  'uniform vec3 uInk;uniform vec3 uRim;uniform float uShadowAmt;uniform int uMode;uniform sampler2D uTex;uniform float uHasTex;',
  'float field(vec2 q){',
  ' float f=0.;',
  ' for(int i=0;i<64;i++){',
  '  if(i>=uCount)break;',
  '  vec3 b=uPts[i];',
  '  vec2 d=q-b.xy;',
  '  float r2=4.*b.z*b.z+.001;',
  '  float k=clamp(1.-dot(d,d)/r2,0.,1.);',
  '  f+=2.37*k*k*k;',
  ' }',
  ' return f;',
  '}',
  'void main(){',
  ' vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;',
  ' float f=field(q);',
  ' float fx=field(q+vec2(2.0,0.0));',
  ' float fy=field(q+vec2(0.0,2.0));',
  ' float w=fwidth(f)*1.25+0.02;',
  ' float a=smoothstep(1.-w,1.+w,f);',
  ' vec2 uv=gl_FragCoord.xy/uRes;',
  ' vec4 tex=uHasTex>0.5?texture2D(uTex,uv):vec4(0.);',
  // Heightfield surface normal for 3D glossy shading
  ' vec2 grad=vec2(f-fx,f-fy)*1.45;',
  ' float edgeDepth=smoothstep(1.,2.1,f);',
  ' vec3 N=normalize(vec3(grad.x,grad.y,0.18+0.42*edgeDepth));',
  ' vec3 V=vec3(0.,0.,1.);',
  ' vec3 L1=normalize(vec3(-0.48,-0.58,0.66));',
  ' vec3 L2=normalize(vec3(0.62,0.42,0.66));',
  ' vec3 H1=normalize(L1+V);',
  ' float diff=max(dot(N,L1),0.);',
  ' float spec=pow(max(dot(N,H1),0.),38.);',
  ' float specBroad=pow(max(dot(N,H1),0.),10.);',
  ' float fresnel=pow(1.-max(dot(N,V),0.),2.5);',
  ' float rimBounce=max(dot(N,L2),0.)*fresnel;',
  ' if(uMode==1){',
  // Recessed glossy liquid cutout revealing vibrant pop tiles + deep inner shadow + outer rim sheen
  '  float fs=field(q+vec2(22.,-26.));',
  '  float innerShad=1.-smoothstep(0.95,1.95,fs);',
  '  vec2 refractUv=clamp(uv+grad*0.0045,0.,1.);',
  '  vec3 tileCol=uHasTex>0.5?texture2D(uTex,refractUv).rgb:vec3(0.1);',
  '  vec3 col=mix(tileCol,uRim,innerShad*0.72);',
  '  float innerGlint=(1.-smoothstep(1.,1.38,f))*specBroad;',
  '  col+=vec3(1.,0.98,0.88)*innerGlint*0.42;',
  '  col+=vec3(0.55,0.75,1.)*rimBounce*0.2;',
  // Soft outer rim shadow framing the liquid aperture
  '  float outerEdge=smoothstep(0.62,1.0,f)*(1.-a);',
  '  vec3 outCol=mix(vec3(0.),col,a);',
  '  float outA=max(a,outerEdge*0.35);',
  '  gl_FragColor=vec4(outCol*a,outA);',
  ' }else{',
  // Floating 3D glossy liquid ink with real drop shadow cast down-right
  '  float fShad=field(q-vec2(10.,15.));',
  '  float shadA=smoothstep(0.45,1.25,fShad)*(1.-a)*uShadowAmt;',
  '  vec3 irid=0.55+0.45*cos(6.2832*(f*0.24+q.x*0.0017-q.y*0.0012+uTime*0.16+vec3(0.,0.33,0.67)));',
  '  float edge=1.-smoothstep(1.,2.2,f);',
  // Rich shaded ink body (wet obsidian or molten gold)
  '  vec3 baseInk=uInk*(0.76+0.34*diff);',
  '  baseInk+=vec3(0.95,0.97,1.)*spec*0.62;',
  '  baseInk+=mix(vec3(1.,0.92,0.55),irid,0.55)*rimBounce*0.58;',
  '  baseInk+=vec3(1.)*specBroad*0.12;',
  // Subtle inner AO dip right inside the ink contour
  '  float ao=0.84+0.16*smoothstep(1.,1.65,f);',
  '  baseInk*=ao;',
  // Iridescent chrome refraction wherever the ink crosses text
  '  vec3 chromeBase=mix(vec3(0.97,0.98,1.),irid,0.22+0.78*edge);',
  '  vec3 chrome=chromeBase*(0.82+0.28*diff)+vec3(1.)*spec*0.72+irid*fresnel*0.4;',
  '  vec3 inkFinal=mix(baseInk,chrome,tex.r);',
  '  float outA=a+shadA*(1.-a);',
  '  vec3 outRgb=inkFinal*a+vec3(0.02,0.03,0.08)*shadA*(1.-a);',
  '  gl_FragColor=vec4(outRgb,outA);',
  ' }',
  '}',
].join('\n');

const LOADER_FRAG = [
  'precision highp float;',
  'uniform vec2 uRes;uniform float uDpr;uniform float uT;uniform vec3 uFloodCol;',
  'float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',
  'float cl(float x){return clamp(x,0.,1.);}',
  'float sp(float t,float a,float b){return cl((t-a)/(b-a));}',
  'float eo(float x){return 1.-pow(1.-x,3.);}',
  'float markSdf(vec2 q,float t){',
  ' float grow=eo(sp(t,0.,.26));float sp2=eo(sp(t,.28,.74));',
  ' float r=8.*grow+2.5*sp2;float d=length(q)-r*(1.-sp2*.25);',
  ' float s=16.*sp2;',
  ' for(int i=0;i<4;i++){float a=.7854+1.5708*float(i);vec2 c=vec2(cos(a),sin(a))*s;d=smin(d,length(q-c)-r*.82,9.*sp2+.01);}',
  ' return d;}',
  'float fieldSdf(vec2 q,float t,float maxD){',
  ' float g=34.;mat2 R=mat2(.7071,-.7071,.7071,.7071);vec2 p=R*q;',
  ' vec2 cell=floor(p/g);float d=1e5;',
  ' float front=eo(sp(t,1.08,2.1))*maxD*1.15;float flood=sp(t,1.8,2.3);',
  ' for(int j=-1;j<=1;j++){float dr=1e5;float kr=.01;',
  '  for(int i=-1;i<=1;i++){',
  '   vec2 c=(cell+vec2(float(i),float(j))+.5)*g;vec2 cw=c*R;float D=length(cw);',
  '   float on=cl((front-D)/(maxD*.12));',
  '   float core=cl(1.-D/(maxD*.6))*cl((t-1.25)/.52);',
  '   float r=g*(.13*on+.27*core*on)+g*1.2*flood*flood;',
  '   if(on<=0.)continue;',
  '   kr=max(kr,g*.55*core+g*.9*flood);',
  '   dr=smin(dr,length(p-c)-r,g*.55*core+g*.9*flood+.01);',
  '  }',
  '  d=smin(d,dr,g*.9*flood+.01);',
  ' }',
  ' return d;}',
  'void main(){',
  ' vec2 q=(vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr)-(uRes/uDpr)*vec2(.5,.5);',
  ' float maxD=length(uRes/uDpr)*.5;',
  ' vec3 navy=mix(vec3(.02,.05,.15),vec3(.09,.22,.54),cl(.5-q.y/(uRes.y/uDpr)+.2));',
  ' vec3 floodCol=uFloodCol;',
  ' float t=uT;vec3 col=navy;',
  // Subtle depth shadow behind X mark
  ' float mdShad=markSdf(q-vec2(4.,6.),t);',
  ' float msA=(1.-smoothstep(-4.,8.,mdShad))*(1.-sp(t,.96,1.25))*0.45;',
  ' col=mix(col,vec3(0.,0.01,0.05),msA);',
  ' float md=markSdf(q,t);float mA=(1.-smoothstep(-.8,.8,md))*(1.-sp(t,.96,1.25));',
  ' vec3 mCol=mix(vec3(1.),vec3(.97,.84,0.),sp(t,.75,.92));col=mix(col,mCol,mA);',
  // Subtle field shadow + chromatic edge split
  ' float fs=1.-smoothstep(-3.,8.,fieldSdf(q-vec2(3.,5.),t,maxD));',
  ' col=mix(col,vec3(0.01,0.02,0.08),fs*0.32*(1.-sp(t,1.8,2.3)));',
  ' float fa=1.-smoothstep(-.8,.8,fieldSdf(q,t,maxD));',
  ' float fr=1.-smoothstep(-.8,.8,fieldSdf(q+vec2(1.9,0.),t,maxD));',
  ' float fb=1.-smoothstep(-.8,.8,fieldSdf(q-vec2(1.9,0.),t,maxD));',
  ' float toY=sp(t,1.65,2.15);',
  ' vec3 dotCol=mix(vec3(1.),floodCol,toY);',
  ' col=vec3(mix(col.r,dotCol.r,fr),mix(col.g,dotCol.g,fa),mix(col.b,dotCol.b,fb));',
  ' gl_FragColor=vec4(col,1.);',
  '}',
].join('\n');

type GlHandle = {
  gl: WebGLRenderingContext;
  prog: WebGLProgram;
  u: (n: string) => WebGLUniformLocation | null;
  tex: WebGLTexture | null;
};

function makeGl(canvas: HTMLCanvasElement, frag: string): GlHandle | null {
  const off = () => {
    canvas.style.display = 'none';
    return null;
  };
  canvas.addEventListener('webglcontextlost', off);
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl || gl.isContextLost()) return off();
  gl.getExtension('OES_standard_derivatives');
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, '#extension GL_OES_standard_derivatives : enable\n' + frag);
  if (!vs || !fs) return off();
  const prog = gl.createProgram();
  if (!prog) return off();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return off();
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const cache: Record<string, WebGLUniformLocation | null> = {};
  const u = (n: string) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(prog, n)));
  return { gl, prog, u, tex: null };
}

function uploadTex(g: GlHandle, src: HTMLCanvasElement) {
  const { gl } = g;
  if (!g.tex) g.tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, g.tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

function paintText(ctx: CanvasRenderingContext2D, el: HTMLElement, origin: DOMRect, dpr: number) {
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  const ls = parseFloat(cs.letterSpacing);
  const c = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  if ('letterSpacing' in c) c.letterSpacing = (isNaN(ls) ? 0 : ls) + 'px';
  const m = ctx.measureText('Hg');
  const ascent = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
  const descent = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
  const lh = ascent + descent;
  const pad = (r.height - lh) / 2;
  const raw = el.textContent || '';
  const txt =
    cs.textTransform === 'uppercase'
      ? raw.toUpperCase()
      : cs.textTransform === 'lowercase'
        ? raw.toLowerCase()
        : raw;
  ctx.fillText(txt, r.left - origin.left, r.top - origin.top + pad + ascent);
  ctx.restore();
}

type BlobPt = { x: number; y: number; r: number; born: number; hold: number };

function drawMetaballs(
  g: GlHandle | null,
  dpr: number,
  ptsBuf: Float32Array,
  blobs: { x: number; y: number; r: number }[],
  mode: number,
  ink: [number, number, number],
  rim: [number, number, number],
  shadowAmt: number,
  t: number
) {
  if (!g) return;
  const { gl } = g;
  gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  const n = Math.min(64, blobs.length);
  ptsBuf.fill(0);
  for (let i = 0; i < n; i++) {
    ptsBuf[i * 3] = blobs[i].x;
    ptsBuf[i * 3 + 1] = blobs[i].y;
    ptsBuf[i * 3 + 2] = blobs[i].r;
  }
  gl.uniform2f(g.u('uRes'), gl.canvas.width, gl.canvas.height);
  gl.uniform1f(g.u('uDpr'), dpr);
  gl.uniform3fv(g.u('uPts'), ptsBuf);
  gl.uniform1i(g.u('uCount'), n);
  gl.uniform1f(g.u('uTime'), t);
  gl.uniform3f(g.u('uInk'), ink[0], ink[1], ink[2]);
  gl.uniform3f(g.u('uRim'), rim[0], rim[1], rim[2]);
  gl.uniform1f(g.u('uShadowAmt'), shadowAmt);
  gl.uniform1i(g.u('uMode'), mode);
  gl.uniform1f(g.u('uHasTex'), g.tex ? 1 : 0);
  if (g.tex) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, g.tex);
    gl.uniform1i(g.u('uTex'), 0);
  }
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function sizeCanvasToBox(c: HTMLCanvasElement | null, box: HTMLElement | null, dpr: number) {
  if (!c || !box) return { w: 1, h: 1 };
  const r = box.getBoundingClientRect();
  const w = Math.max(1, Math.round(r.width));
  const h = Math.max(1, Math.round(r.height));
  const tw = Math.round(w * dpr);
  const th = Math.round(h * dpr);
  if (c.width !== tw || c.height !== th) {
    c.width = tw;
    c.height = th;
  }
  return { w, h };
}

// ---------------------------------------------------------------------------
// 1. MoltenLoader — Shaded navy -> X mark -> 45° dot field -> wavy stripes -> flood

export function MoltenLoader({
  isDark = false,
  forceSkip = false,
  onComplete,
}: {
  isDark?: boolean;
  forceSkip?: boolean;
  onComplete?: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const lg = makeGl(canvas, LOADER_FRAG);
    if (!lg) {
      wrap.style.display = 'none';
      onComplete?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let raf = 0;

    const runIntro = (ignoreSeen = false) => {
      cancelAnimationFrame(raf);
      let alreadySeen = false;
      try {
        alreadySeen = !ignoreSeen && sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
      } catch {
        // ignore
      }
      if (forceSkip || prefersReducedMotion() || alreadySeen) {
        wrap.style.display = 'none';
        onComplete?.();
        return;
      }

      wrap.style.display = 'block';
      wrap.style.opacity = '1';
      sizeCanvasToBox(canvas, wrap, dpr);

      const t0 = performance.now() / 1000;
      const floodCol: [number, number, number] = isDarkRef.current
        ? [0.05, 0.05, 0.05]
        : [0.965, 0.831, 0.0];

      const frame = () => {
        const t = performance.now() / 1000 - t0;
        if (t < LOADER_END + 0.05) {
          const g = lg.gl;
          g.viewport(0, 0, g.canvas.width, g.canvas.height);
          g.uniform2f(lg.u('uRes'), g.canvas.width, g.canvas.height);
          g.uniform1f(lg.u('uDpr'), dpr);
          g.uniform1f(lg.u('uT'), t);
          g.uniform3f(lg.u('uFloodCol'), floodCol[0], floodCol[1], floodCol[2]);
          g.drawArrays(g.TRIANGLES, 0, 3);
          wrap.style.opacity = String(1 - easeOut3(span(t, TIMELINE.loaderOut)));
          raf = requestAnimationFrame(frame);
        } else {
          wrap.style.display = 'none';
          try {
            sessionStorage.setItem(LOADER_SESSION_KEY, '1');
          } catch {
            // ignore
          }
          onComplete?.();
        }
      };
      raf = requestAnimationFrame(frame);
    };

    const resize = () => sizeCanvasToBox(canvas, wrap, dpr);
    window.addEventListener('resize', resize);
    const onReplay = () => runIntro(true);
    window.addEventListener(REPLAY_LOADER_EVENT, onReplay);

    runIntro(false);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener(REPLAY_LOADER_EVENT, onReplay);
    };
  }, [forceSkip, onComplete]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-none"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. MoltenHero — Giant wordmark + 3D shaded chrome liquid ink + floating 3D object

export function MoltenHero({
  name = 'Interact',
  script = 'Up',
  tagline = 'Free global public speaking, debate & leadership community • 6,000+ speakers • 45+ campuses',
  isDark = false,
  skipIntro = false,
  floatingVisual,
  children,
}: {
  name?: string;
  script?: string;
  tagline?: string;
  isDark?: boolean;
  skipIntro?: boolean;
  floatingVisual?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nameRef = useRef<HTMLSpanElement | null>(null);
  const scriptRef = useRef<HTMLSpanElement | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const still = prefersReducedMotion();
    let alive = true;

    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
      } catch {
        return false;
      }
    })();

    const inkGl = makeGl(canvas, INK_FRAG);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const ptsBuf = new Float32Array(64 * 3);

    let heroBox = { w: 1, h: 1 };
    let nameBox = { top: 1, h: 1 };

    const paintHeroMask = () => {
      if (!inkGl || !canvas) return;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const x = c.getContext('2d');
      if (!x) return;
      const origin = hero.getBoundingClientRect();
      for (const el of [nameRef.current, scriptRef.current]) {
        if (el) paintText(x, el, origin, dpr);
      }
      uploadTex(inkGl, c);
    };

    const layout = () => {
      heroBox = sizeCanvasToBox(canvas, hero, dpr);
      if (nameRef.current) {
        const nr = nameRef.current.getBoundingClientRect();
        const hr = hero.getBoundingClientRect();
        nameBox = { top: nr.top - hr.top, h: Math.max(1, nr.height) };
      }
      paintHeroMask();
    };
    layout();
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => alive && layout());
    const ro = new ResizeObserver(layout);
    ro.observe(hero);

    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    let normX = 0;
    let normY = 0;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      normX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      normY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const trail: BlobPt[] = [];
    const pushTrail = (x: number, y: number, r: number, hold: number, born = performance.now() / 1000) => {
      trail.push({ x, y, r, born, hold });
      if (trail.length > 52) trail.shift();
    };

    let t0 = performance.now() / 1000 - (!skipIntro && !still && !alreadySeen ? 0 : TIMELINE.heroIn);
    let swooshU = 0;
    const onReplay = () => {
      t0 = performance.now() / 1000;
      swooshU = 0;
      trail.length = 0;
    };
    window.addEventListener(REPLAY_LOADER_EVENT, onReplay);

    let raf = 0;
    let curTiltX = 0;
    let curTiltY = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const tn = performance.now() / 1000;
      const t = still ? 99 : tn - t0;

      // Self-writing script mask
      const sk = scriptRef.current;
      if (sk) {
        const pct = still ? 100 : easeInOut3(span(t, TIMELINE.scriptWrite)) * 100;
        sk.style.setProperty('--w', `${pct.toFixed(1)}%`);
      }

      // Reactive 3D floating hero object with parallax tilt + float bob
      const fl = floatRef.current;
      if (fl) {
        const k = still ? 1 : easeOut3(span(t, TIMELINE.badgeIn));
        curTiltX += (normX - curTiltX) * 0.08;
        curTiltY += (normY - curTiltY) * 0.08;
        const bob = still ? 0 : Math.sin(tn * 1.4) * 10;
        const rot = still ? -6 : -6 + Math.sin(tn * 0.8) * 3.5 + curTiltX * 8;
        fl.style.opacity = k.toFixed(3);
        fl.style.transform = `translate3d(${(curTiltX * -14).toFixed(1)}px, ${((1 - k) * 44 + bob + curTiltY * -10).toFixed(1)}px, 0) perspective(900px) rotateY(${(curTiltX * 14).toFixed(1)}deg) rotateX(${(-curTiltY * 10).toFixed(1)}deg) rotateZ(${rot.toFixed(2)}deg)`;
      }

      const hr = hero.getBoundingClientRect();
      if (!inkGl || hr.bottom < -60 || hr.top > window.innerHeight + 60) return;

      const blobs: { x: number; y: number; r: number }[] = [];
      const unit = Math.max(0.5, nameBox.h / 170);

      if (!still && t >= TIMELINE.heroIn) {
        // Hanging liquid drop above the wordmark with organic wobble
        const dropK = easeOut3(span(t, [TIMELINE.heroIn, TIMELINE.heroIn + 0.55]));
        for (let j = 0; j < 14; j++) {
          const u = j / 13;
          const wob = Math.sin(tn * 1.8 - u * 4.2) * 7 * (1 - u);
          blobs.push({
            x: heroBox.w * (0.25 + 0.14 * u) + wob,
            y:
              nameBox.top +
              nameBox.h * (0.04 - 0.36 * u + 0.11 * u * u) +
              Math.sin(tn * 2.2 - u * 3) * 3.5 * u,
            r: Math.max(13, 42 * (1 - u)) * unit * dropK,
          });
        }

        // Dramatic intro ink swoosh across wordmark
        if (t < TIMELINE.swoosh[1] + 0.05) {
          const u = easeInOut3(span(t, TIMELINE.swoosh));
          const step = 34 * unit;
          while (swooshU < u) {
            const p = swooshAt(swooshU);
            const hx = p[0] * heroBox.w;
            const hy = nameBox.top + p[1] * nameBox.h;
            const last = trail[trail.length - 1];
            if (!last || Math.hypot(last.x - hx, last.y - hy) >= step) {
              pushTrail(
                hx,
                hy,
                34 * unit * (0.86 + 0.22 * Math.sin(swooshU * 9)),
                1.25,
                tn - (t - TIMELINE.swoosh[0]) + swooshU * 1.55
              );
            }
            swooshU += 0.004;
          }
        }
      }

      // Ultra-reactive pointer ink trail with satellite droplets on fast flicks
      const lx = px - hr.left;
      const ly = py - hr.top;
      if (!still && t > TIMELINE.heroIn + 0.3 && lx > 0 && ly > 0 && lx < heroBox.w && ly < heroBox.h) {
        const d = Math.hypot(px - lastPx, py - lastPy);
        if (d > 10) {
          const speed = Math.min(1, d / 50);
          const steps = lastPx < -1e3 ? 1 : Math.min(7, Math.ceil(d / 18));
          for (let s2 = 1; s2 <= steps; s2++) {
            const f = s2 / steps;
            const bx = lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f);
            const by = lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f);
            pushTrail(bx, by, (24 + 16 * speed) * unit, 0.48);
          }
          // Fast flick throws a tiny satellite splatter drop
          if (speed > 0.65) {
            const ang = Math.atan2(py - lastPy, px - lastPx) + (Math.random() - 0.5) * 1.6;
            pushTrail(
              lx + Math.cos(ang) * 34 * unit,
              ly + Math.sin(ang) * 34 * unit,
              (10 + 7 * Math.random()) * unit,
              0.32
            );
          }
          lastPx = px;
          lastPy = py;
        }
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const b = trail[i];
        const k = inkLife(tn - b.born, b.hold);
        if (k <= 0) {
          trail.splice(i, 1);
          continue;
        }
        blobs.push({ x: b.x, y: b.y + (1 - k) * 20 * unit, r: b.r * Math.sqrt(k) });
      }

      const inkRgb: [number, number, number] = isDarkRef.current
        ? [0.965, 0.831, 0.0]
        : [0.07, 0.07, 0.08];
      const shadowAmt = isDarkRef.current ? 0.25 : 0.46;
      drawMetaballs(inkGl, dpr, ptsBuf, blobs.slice(-64), 0, inkRgb, [0.05, 0.05, 0.05], shadowAmt, tn);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener(REPLAY_LOADER_EVENT, onReplay);
      if (inkGl?.tex) inkGl.gl.deleteTexture(inkGl.tex);
    };
  }, [skipIntro]);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[calc(100svh-4rem)] overflow-hidden isolate flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-8"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      {/* Subtle Studio Radial Depth Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 65% 42%, rgba(246,212,0,0.08), transparent 55%)'
            : 'radial-gradient(circle at 68% 40%, rgba(255,255,255,0.34), transparent 56%)',
        }}
      />

      {/* WebGL 3D-Shaded Liquid Ink Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-[2] pointer-events-none block"
      />

      {/* Top meta row */}
      <div className="relative z-[4] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-[1.5px] border-[var(--ink-border)] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-primary)] bg-[var(--bg-page)]/80 backdrop-blur-sm shadow-[3px_3px_0px_var(--ink-shadow)]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Global &amp; Pan-India Ecosystem &bull; 6,000+ Members &bull; 45+ Campuses
        </div>
        <button
          type="button"
          onClick={triggerMoltenLoaderReplay}
          className="mit-pill bg-[var(--bg-page)]/80 backdrop-blur-sm cursor-pointer shadow-[2px_2px_0px_var(--ink-shadow)]"
        >
          ↻ Replay Intro
        </button>
      </div>

      {/* Giant Wordmark + Overlapping 3D Translucent Hero Visual */}
      <div className="relative z-[1] my-auto py-6 sm:py-10">
        <div className="relative">
          <h1
            className="m-0 flex flex-wrap items-baseline gap-x-2 sm:gap-x-3 leading-[0.84] select-none"
            aria-label={`${name} ${script}`}
          >
            <span
              ref={nameRef}
              aria-hidden="true"
              className="font-heading font-extrabold tracking-[-0.065em] text-[var(--text-primary)]"
              style={{
                fontSize: 'clamp(56px, 13.8vw, 224px)',
                textShadow: isDark
                  ? '0 14px 36px rgba(0,0,0,0.65)'
                  : '0 12px 28px rgba(13,13,13,0.12)',
              }}
            >
              {name}
            </span>
            <span
              ref={scriptRef}
              aria-hidden="true"
              className="font-script font-bold tracking-[-0.02em] leading-[0.7] px-[0.14em] -mx-[0.14em] text-[var(--text-primary)] mit-script-mask"
              style={{ fontSize: 'clamp(64px, 15vw, 240px)' }}
            >
              {script}
            </span>
          </h1>

          {/* Floating 3D Translucent Object overlapping wordmark (just like template console) */}
          {floatingVisual && (
            <div
              ref={floatRef}
              className="hidden lg:block pointer-events-none select-none z-[3] absolute right-[4%] top-[-14%] w-[240px] xl:w-[290px]"
              style={{ willChange: 'transform', opacity: 0 }}
            >
              {floatingVisual}
            </div>
          )}
        </div>

        <div className="mt-6 sm:mt-8 max-w-2xl space-y-5 relative z-[4]">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-primary)]/85 leading-relaxed">
            {tagline}
          </p>
          {children}
        </div>
      </div>

      {/* Bottom Scroll Cue (Shaded Molten Drop) */}
      <div className="relative z-[4] flex flex-col items-center gap-1 pt-2 pointer-events-none">
        <svg
          width="30"
          height="48"
          viewBox="0 0 40 66"
          aria-hidden="true"
          style={{ filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.22))' }}
        >
          <line
            x1="20"
            y1="0"
            x2="20"
            y2="38"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeDasharray="2 5"
            strokeLinecap="round"
            className="text-[var(--text-primary)]"
          />
          <path
            d="M20 38 C34 42 38 54 28 60 C22 64 12 63 8 57 C3 49 9 41 20 38 Z"
            fill="currentColor"
            className="text-[var(--text-primary)]"
          />
        </svg>
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[var(--text-primary)]">
          Scroll
        </span>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. MoltenShowreel — Expanding inset panel with shadow + 3D backdrop

export function MoltenShowreel({
  backgroundImage,
  children,
}: {
  backgroundImage?: string;
  children: React.ReactNode;
}) {
  const secRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const sec = secRef.current;
    const card = cardRef.current;
    if (!sec || !card) return;
    const still = prefersReducedMotion();
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const vh = window.innerHeight;
      const tn = performance.now() / 1000;
      const r = sec.getBoundingClientRect();
      const k = still ? 1 : easeInOut3(clamp01(-r.top / (vh * 0.55)));
      const ix = (1 - k) * 9;
      const iy = (1 - k) * 16;
      card.style.clipPath = `inset(${iy.toFixed(2)}% ${ix.toFixed(2)}% 0% ${ix.toFixed(2)}% round ${((1 - k) * 32).toFixed(1)}px)`;
      if (imgRef.current) {
        const sc = 1.12 - k * 0.08 + (still ? 0 : Math.sin(tn * 0.45) * 0.015);
        imgRef.current.style.transform = `scale(${sc.toFixed(4)})`;
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={secRef} className="relative h-[165svh]" aria-label="Global Ecosystem Showcase">
      <div className="sticky top-16 h-[calc(100svh-4rem)] flex items-center justify-center overflow-hidden">
        <div
          ref={cardRef}
          className="relative w-full h-full overflow-hidden text-white flex flex-col justify-between shadow-[0_32px_90px_rgba(5,13,38,0.55)]"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, #17337a 0%, #0a2bd8 42%, #050d26 100%)',
            willChange: 'clip-path',
          }}
        >
          {backgroundImage && (
            <>
              <img
                ref={imgRef}
                src={backgroundImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-screen pointer-events-none"
                style={{ willChange: 'transform' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(120deg, rgba(5,13,38,0.88) 0%, rgba(10,43,216,0.42) 55%, rgba(5,13,38,0.72) 100%)',
                }}
              />
            </>
          )}
          <div className="relative z-10 w-full h-full flex items-center">{children}</div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. MoltenManifesto — Scroll-reactive curved edge + cast drop shadow

export function MoltenManifesto({
  kicker = 'Who we are',
  lines,
}: {
  kicker?: string;
  lines: string[];
}) {
  const secRef = useRef<HTMLElement | null>(null);
  const edgeRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const still = prefersReducedMotion();
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const vh = window.innerHeight;
      const r = sec.getBoundingClientRect();
      const k = clamp01((vh - r.top) / (vh * 0.85));
      if (edgeRef.current) {
        const bulge = (1 - k) * 100;
        edgeRef.current.setAttribute(
          'd',
          `M0,${bulge.toFixed(1)} C25,${(bulge * 0.15).toFixed(1)} 75,${(bulge * 0.15).toFixed(1)} 100,${bulge.toFixed(1)} L100,101 L0,101 Z`
        );
      }
      const lineEls = Array.from(sec.querySelectorAll('[data-mit-line]')) as HTMLElement[];
      lineEls.forEach((el, i) => {
        const p = still
          ? 1
          : easeOut3(clamp01((vh * 0.92 - el.getBoundingClientRect().top) / (vh * 0.24) - i * 0.06));
        el.style.transform = `translateY(${((1 - p) * 108).toFixed(1)}%)`;
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      ref={secRef}
      id="mit-about"
      className="relative z-[3] -mt-[12svh] pt-[calc(12svh+clamp(36px,6vw,96px))] pb-[clamp(32px,5vw,72px)] px-4 sm:px-8 lg:px-12"
      aria-label="Manifesto"
    >
      <svg
        className="absolute left-0 top-0 w-full h-[12svh] block pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{ filter: 'drop-shadow(0 -14px 24px rgba(0,0,0,0.35))' }}
      >
        <path
          ref={edgeRef}
          d="M0,100 C25,15 75,15 100,100 L100,101 L0,101 Z"
          fill="var(--bg-page)"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto" style={{ backgroundColor: 'var(--bg-page)' }}>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-primary)]/60 mb-5">
          {kicker}
        </p>
        <p
          className="m-0 font-heading font-medium uppercase tracking-[-0.035em] leading-[0.98] text-[var(--text-primary)]"
          style={{ fontSize: 'clamp(28px, 4.4vw, 68px)' }}
        >
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.04em]">
              <i
                data-mit-line=""
                className={`block not-italic will-change-transform ${i === 0 ? 'md:pl-[30%]' : ''}`}
              >
                {line}
              </i>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. MoltenWorksGrid — Recessed 3D-shaded liquid metaball window uncovering tiles

export type MoltenWorkCard = {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  meta: string;
  icon: string;
  tile: string;
  to: string;
  external?: boolean;
};

export function MoltenWorksGrid({
  items,
  isDark = false,
}: {
  items: MoltenWorkCard[];
  isDark?: boolean;
}) {
  const secRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const sec = secRef.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;
    const still = prefersReducedMotion();
    const worksGl = makeGl(canvas, INK_FRAG);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const ptsBuf = new Float32Array(64 * 3);
    let box = { w: 1, h: 1 };

    const paintTiles = () => {
      if (!worksGl || !canvas) return;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const x = c.getContext('2d');
      if (!x) return;
      const o = sec.getBoundingClientRect();
      x.scale(dpr, dpr);
      x.fillStyle = isDarkRef.current ? '#0d0d0d' : '#f6d400';
      x.fillRect(0, 0, c.width, c.height);
      const palette = isDarkRef.current ? MOLTEN_TILES_DARK : MOLTEN_TILES;
      const cards = Array.from(sec.querySelectorAll('[data-mit-card]')) as HTMLElement[];
      cards.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const item = items[i];
        const tile = isDarkRef.current
          ? palette[i % palette.length]
          : item?.tile || palette[i % palette.length];
        const inkCol = palette[(i + 4) % palette.length];
        x.fillStyle = tile;
        x.fillRect(r.left - o.left, r.top - o.top, r.width + 1, r.height + 1);
        x.save();
        x.beginPath();
        x.rect(r.left - o.left, r.top - o.top, r.width, r.height);
        x.clip();
        x.fillStyle = inkCol.toLowerCase() === tile.toLowerCase() ? '#0d0d0d' : inkCol;
        x.font = `800 ${Math.round(r.width * 0.19)}px 'Inter Tight', system-ui, sans-serif`;
        x.textBaseline = 'middle';
        x.globalAlpha = isDarkRef.current ? 0.36 : 0.48;
        x.fillText(
          (item?.title || '').split(' ')[0].toUpperCase(),
          r.left - o.left - r.width * 0.03,
          r.top - o.top + r.height * 0.5
        );
        x.restore();
      });
      uploadTex(worksGl, c);
    };

    const layout = () => {
      box = sizeCanvasToBox(canvas, sec, dpr);
      paintTiles();
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(sec);

    let px = -1e4;
    let py = -1e4;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const chain = Array.from({ length: 10 }, () => ({ x: 0, y: 0 }));
    let chainInit = false;
    let wander = 0;
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const r = sec.getBoundingClientRect();
      if (!worksGl || r.bottom < -50 || r.top > window.innerHeight + 50) return;

      const vh = window.innerHeight;
      const tn = performance.now() / 1000;
      const inside = px > r.left && px < r.right && py > r.top && py < r.bottom;
      if (!still) wander += 0.005;
      const tw = still ? 0 : tn;
      const tx = inside ? px - r.left : box.w * (0.5 + 0.36 * Math.sin(wander * 2.1));
      const ty = inside
        ? py - r.top
        : clamp01((vh * 0.5 - r.top) / Math.max(1, box.h)) * box.h +
          Math.sin(wander * 3.1) * box.h * 0.09;

      if (!chainInit) {
        chain.forEach((c) => {
          c.x = tx;
          c.y = ty;
        });
        chainInit = true;
      }
      chain.forEach((c, i) => {
        const lead = i === 0 ? { x: tx, y: ty } : chain[i - 1];
        const k = still ? 1 : i === 0 ? 0.085 : 0.22;
        c.x += (lead.x - c.x) * k;
        c.y += (lead.y - c.y) * k;
      });
      const base = Math.min(box.w, 1300) * 0.165;
      const blobs = chain.map((c, i) => ({
        x: c.x,
        y: c.y,
        r: base * (1 - i * 0.075) * (1 + 0.12 * Math.sin(tw * 2.3 + i * 1.6)),
      }));
      const head = chain[0];
      for (let j = 0; j < 2; j++) {
        const a2 = tw * (0.95 + j * 0.55) + j * 2.4;
        blobs.push({
          x: head.x + Math.cos(a2) * base * 0.74,
          y: head.y + Math.sin(a2) * base * 0.56,
          r: base * (0.44 - j * 0.08),
        });
      }
      drawMetaballs(worksGl, dpr, ptsBuf, blobs, 1, [0, 0, 0], [0.04, 0.04, 0.05], 0.4, tn);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      if (worksGl?.tex) worksGl.gl.deleteTexture(worksGl.tex);
    };
  }, [items, isDark]);

  return (
    <div
      ref={secRef}
      className="relative rounded-3xl overflow-hidden border-[1.5px] border-[var(--ink-border)] shadow-[10px_10px_0px_var(--ink-shadow)] isolate"
      style={{ backgroundColor: 'var(--bg-page)' }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-0 pointer-events-none block"
      />
      <ul className="relative z-[1] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 list-none m-0 p-0">
        {items.map((item) => {
          const inner = (
            <div className="h-full min-h-[215px] p-6 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <span
                  className="text-4xl leading-none transition-transform duration-500 group-hover:scale-115 group-hover:-rotate-8"
                  style={{ filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.28))' }}
                >
                  {item.icon}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border-[1.5px] border-[var(--ink-border)] bg-[var(--bg-page)]/88 text-[var(--text-primary)] shadow-[2px_2px_0px_var(--ink-shadow)]">
                  {item.meta}
                </span>
              </div>

              <div className="space-y-1.5 mt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-primary)]/80">
                  {item.subtitle}
                </p>
                <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between pt-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text-primary)]/75">
                  <span>{item.kind}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          );

          return (
            <li
              key={item.id}
              data-mit-card=""
              className="group relative border-b border-r border-[var(--ink-border)]/25 last:border-b-0"
            >
              {item.external ? (
                <a
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--ink-border)]"
                >
                  {inner}
                </a>
              ) : (
                <Link
                  to={item.to}
                  className="block h-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--ink-border)]"
                >
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. MoltenFooterShell — Solid black footer with 3D-shaded pouring yellow ink + overlapping 3D hand

export function MoltenFooterShell({
  signoff = 'SPEAK UP',
  handVisual,
  children,
}: {
  signoff?: string;
  handVisual?: React.ReactNode;
  children: React.ReactNode;
}) {
  const footRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const signRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const foot = footRef.current;
    const canvas = canvasRef.current;
    const sign = signRef.current;
    if (!foot || !canvas || !sign) return;
    const still = prefersReducedMotion();
    let alive = true;

    const footGl = makeGl(canvas, INK_FRAG);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const ptsBuf = new Float32Array(64 * 3);
    let footBox = { w: 1, h: 1 };

    const paintSignMask = () => {
      if (!footGl || !canvas) return;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const x = c.getContext('2d');
      if (!x) return;
      paintText(x, sign, foot.getBoundingClientRect(), dpr);
      uploadTex(footGl, c);
    };

    const layout = () => {
      footBox = sizeCanvasToBox(canvas, foot, dpr);
      paintSignMask();
    };
    layout();
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => alive && layout());
    const ro = new ResizeObserver(layout);
    ro.observe(foot);

    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const trail: BlobPt[] = [];
    const pushTrail = (x: number, y: number, r: number, hold: number) => {
      trail.push({ x, y, r, born: performance.now() / 1000, hold });
      if (trail.length > 50) trail.shift();
    };

    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const r = foot.getBoundingClientRect();
      if (!footGl || r.bottom < -50 || r.top > window.innerHeight + 50) return;

      const tn = performance.now() / 1000;
      const vh = window.innerHeight;
      const lx = px - r.left;
      const ly = py - r.top;

      if (!still && lx > 0 && ly > 0 && lx < footBox.w && ly < footBox.h) {
        const d = Math.hypot(px - lastPx, py - lastPy);
        if (d > 12) {
          const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 22));
          for (let s2 = 1; s2 <= steps; s2++) {
            const f = s2 / steps;
            pushTrail(
              lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f),
              lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f),
              28 + Math.min(1, d / 55) * 18,
              0.68
            );
          }
          lastPx = px;
          lastPy = py;
        }
      }

      const blobs: { x: number; y: number; r: number }[] = [];
      const tw = still ? 0 : tn;
      const enter = still ? 1 : clamp01((vh - r.top) / Math.max(1, Math.min(footBox.h, vh * 0.65)));
      const sx = footBox.w * 0.5;
      const poolY = Math.min(footBox.h * 0.24, 140);
      const p1 = clamp01(enter / 0.45);
      const p2 = easeOut3(clamp01((enter - 0.3) / 0.7));

      if (p1 > 0 && p2 < 0.85) {
        const len = p1 * poolY;
        const sr = 14 + 12 * (1 - p2 / 0.85);
        for (let y = -20; y < len; y += sr * 1.2) {
          blobs.push({ x: sx + Math.sin(y * 0.02 + tw * 2) * 4, y, r: sr });
        }
      }
      if (p2 > 0) {
        const spread = 30 + p2 * footBox.w * 0.48;
        const n = Math.min(36, Math.max(2, Math.ceil((2 * spread) / 36)));
        for (let j = 0; j <= n; j++) {
          const u = j / n;
          const bx = sx - spread + u * 2 * spread + Math.sin(tw * 0.3) * 34;
          const taper = Math.sin(Math.PI * u);
          blobs.push({
            x: bx,
            y: poolY + Math.sin(bx * 0.008 + tw * 0.8) * 10 + (u - 0.5) * 24,
            r: (22 + 16 * taper) * (0.7 + 0.3 * p2),
          });
        }
      }

      const room = 64 - blobs.length;
      for (let i = trail.length - 1; i >= 0; i--) {
        const b = trail[i];
        const k = inkLife(tn - b.born, b.hold);
        if (k <= 0) {
          trail.splice(i, 1);
          continue;
        }
        if (trail.length - i <= room) {
          blobs.push({ x: b.x, y: b.y + (1 - k) * 22, r: b.r * Math.sqrt(k) });
        }
      }

      drawMetaballs(footGl, dpr, ptsBuf, blobs.slice(0, 64), 0, [0.965, 0.831, 0.0], [0.05, 0.05, 0.05], 0.35, tn);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      if (footGl?.tex) footGl.gl.deleteTexture(footGl.tex);
    };
  }, []);

  return (
    <footer
      ref={footRef}
      id="mit-contact"
      className="relative bg-[#0d0d0d] text-[#f6d400] isolate overflow-hidden mt-20 no-print"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-[1] pointer-events-none block"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="relative z-0 flex justify-center mb-12 overflow-visible">
          <h2
            ref={signRef}
            className="font-heading font-extrabold uppercase whitespace-nowrap tracking-[-0.045em] leading-[0.86] text-[#f6d400] select-none m-0"
            style={{ fontSize: 'clamp(52px, 12.5vw, 192px)' }}
          >
            {signoff}
          </h2>
          {handVisual && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] w-[90px] sm:w-[130px] lg:w-[165px]">
              {handVisual}
            </div>
          )}
        </div>
        <div className="relative z-[3]">{children}</div>
      </div>
    </footer>
  );
}
