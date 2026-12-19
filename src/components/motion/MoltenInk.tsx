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
  '#1D4ED8',
  '#2563EB',
  '#0F766E',
  '#3B82F6',
  '#0284C7',
  '#1E40AF',
  '#0D9488',
  '#60A5FA',
  '#334155',
  '#0369A1',
  '#1D4ED8',
  '#0F766E',
];

export const MOLTEN_TILES_DARK = [
  '#172554',
  '#1E3A8A',
  '#134E4A',
  '#1E40AF',
  '#0C4A6E',
  '#1E293B',
  '#115E59',
  '#1D4ED8',
  '#0F172A',
  '#075985',
  '#172554',
  '#134E4A',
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

const getOptimalDpr = () => {
  if (typeof window === 'undefined') return 1;
  const maxDpr = window.innerWidth < 768 ? 1.25 : 1.5;
  return Math.min(window.devicePixelRatio || 1, maxDpr);
};

// Cobalt & Obsidian-Navy palette constants (ZERO yellow)
const COBALT_LIGHT_INK: [number, number, number] = [0.114, 0.306, 0.847]; // #1D4ED8
const COBALT_DARK_INK: [number, number, number] = [0.376, 0.58, 0.98]; // #6094FA
const COBALT_LIGHT_RIM: [number, number, number] = [0.58, 0.76, 1.0]; // Cool Ice-Blue
const COBALT_DARK_RIM: [number, number, number] = [0.059, 0.075, 0.102]; // #0F131A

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
  // Transparent blue water-droplet lens revealing hidden Cobalt programme layer underneath
  '  float fs=field(q+vec2(14.,-18.));',
  '  float innerShad=1.-smoothstep(0.96,1.85,fs);',
  '  float lensCurve=smoothstep(1.0,2.25,f);',
  '  vec2 refractUv=clamp(uv+grad*(0.0095*(1.-0.38*lensCurve)),0.,1.);',
  '  vec3 tileCol=uHasTex>0.5?texture2D(uTex,refractUv).rgb:vec3(0.14,0.31,0.77);',
  '  vec3 col=mix(tileCol,uRim,innerShad*0.42);',
  '  float innerGlint=(1.-smoothstep(1.,1.42,f))*specBroad;',
  '  float crownSpec=spec*0.58*lensCurve;',
  '  col+=vec3(0.85,0.90,0.99)*innerGlint*0.52;',
  '  col+=vec3(0.96,0.98,1.0)*crownSpec;',
  '  col+=vec3(0.40,0.52,0.91)*rimBounce*0.36;',
  // Bright pale-blue meniscus ring right along the droplet edge
  '  float meniscus=smoothstep(0.96,1.08,f)*(1.-smoothstep(1.08,1.28,f));',
  '  col=mix(col,vec3(0.77,0.82,0.96),meniscus*0.52);',
  // Soft outer rim shadow grounding the water droplet over the grid
  '  float outerEdge=smoothstep(0.68,1.0,f)*(1.-a);',
  '  vec3 outCol=mix(vec3(0.09,0.14,0.28),col,a);',
  '  float outA=max(a,outerEdge*0.24);',
  '  gl_FragColor=vec4(outCol*outA,outA);',
  ' }else{',
  // Floating 3D glossy liquid ink with real drop shadow cast down-right
  '  float fShad=field(q-vec2(10.,15.));',
  '  float shadA=smoothstep(0.45,1.25,fShad)*(1.-a)*uShadowAmt;',
  '  vec3 irid=0.55+0.45*cos(6.2832*(f*0.24+q.x*0.0017-q.y*0.0012+uTime*0.16+vec3(0.,0.33,0.67)));',
  '  float edge=1.-smoothstep(1.,2.2,f);',
  // Rich shaded ink body (glossy Cobalt / Luminous Cobalt)
  '  vec3 baseInk=uInk*(0.76+0.34*diff);',
  '  baseInk+=vec3(0.95,0.97,1.)*spec*0.62;',
  '  baseInk+=mix(vec3(0.58,0.76,1.0),irid,0.55)*rimBounce*0.58;',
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
  ' vec3 mCol=mix(vec3(1.),vec3(0.114,0.306,0.847),sp(t,.75,.92));col=mix(col,mCol,mA);',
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
  dispose: () => void;
};

function makeGl(
  canvas: HTMLCanvasElement,
  frag: string,
  onContextLost?: () => void
): GlHandle | null {
  const onLost = (e?: Event) => {
    e?.preventDefault();
    canvas.style.display = 'none';
    onContextLost?.();
  };
  canvas.addEventListener('webglcontextlost', onLost);

  const gl = canvas.getContext('webgl', {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false,
    powerPreference: 'default',
  });
  if (!gl || gl.isContextLost()) {
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.style.display = 'none';
    return null;
  }
  gl.getExtension('OES_standard_derivatives');
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, '#extension GL_OES_standard_derivatives : enable\n' + frag);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.style.display = 'none';
    return null;
  }
  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.style.display = 'none';
    return null;
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.style.display = 'none';
    return null;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const cache: Record<string, WebGLUniformLocation | null> = {};
  const u = (n: string) => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(prog, n)));

  const handle: GlHandle = {
    gl,
    prog,
    u,
    tex: null,
    dispose: () => {
      canvas.removeEventListener('webglcontextlost', onLost);
      if (handle.tex) {
        gl.deleteTexture(handle.tex);
        handle.tex = null;
      }
      if (buf) gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
  return handle;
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

    const dpr = getOptimalDpr();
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
        ? COBALT_DARK_RIM
        : COBALT_LIGHT_INK;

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
      lg.dispose();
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
    let dpr = getOptimalDpr();
    const ptsBuf = new Float32Array(64 * 3);

    let heroBox = { w: 1, h: 1 };
    let heroRect = hero.getBoundingClientRect();
    let nameBox = { top: 1, h: 1 };
    let inView = true;
    let pageVisible = !document.hidden;

    const paintHeroMask = () => {
      if (!inkGl || !canvas) return;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const x = c.getContext('2d');
      if (!x) return;
      for (const el of [nameRef.current, scriptRef.current]) {
        if (el) paintText(x, el, heroRect, dpr);
      }
      uploadTex(inkGl, c);
    };

    const updateRect = () => {
      heroRect = hero.getBoundingClientRect();
    };

    const layout = () => {
      dpr = getOptimalDpr();
      heroRect = hero.getBoundingClientRect();
      heroBox = sizeCanvasToBox(canvas, hero, dpr);
      if (nameRef.current) {
        const nr = nameRef.current.getBoundingClientRect();
        nameBox = { top: nr.top - heroRect.top, h: Math.max(1, nr.height) };
      }
      paintHeroMask();
    };
    layout();
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => alive && layout());
    const ro = new ResizeObserver(layout);
    ro.observe(hero);
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });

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
    const onLeave = () => {
      px = -1e4;
      py = -1e4;
      lastPx = -1e4;
      lastPy = -1e4;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('pointercancel', onLeave, { passive: true });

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
      raf = 0;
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

      const hr = heroRect;
      if (inkGl && hr.bottom >= -60 && hr.top <= window.innerHeight + 60) {
        const blobs: { x: number; y: number; r: number }[] = [];
        const unit = Math.max(0.5, nameBox.h / 170);

        if (still) {
          for (let j = 0; j < 10; j++) {
            const u = j / 9;
            blobs.push({
              x: heroBox.w * (0.25 + 0.14 * u),
              y: nameBox.top + nameBox.h * (0.04 - 0.36 * u + 0.11 * u * u),
              r: Math.max(13, 42 * (1 - u)) * unit,
            });
          }
        } else if (t >= TIMELINE.heroIn) {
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

        const inkRgb = isDarkRef.current ? COBALT_DARK_INK : COBALT_LIGHT_INK;
        const rimRgb = isDarkRef.current ? COBALT_DARK_RIM : COBALT_LIGHT_RIM;
        const shadowAmt = isDarkRef.current ? 0.28 : 0.26;
        drawMetaballs(inkGl, dpr, ptsBuf, blobs.slice(-64), 0, inkRgb, rimRgb, shadowAmt, tn);
      }

      if (!still && alive && inView && pageVisible) {
        raf = requestAnimationFrame(frame);
      }
    };

    const startLoop = () => {
      if (!still && alive && inView && pageVisible && !raf) {
        raf = requestAnimationFrame(frame);
      }
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { rootMargin: '80px' }
    );
    io.observe(hero);

    const onVis = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVis);

    if (still) {
      frame();
    } else {
      startLoop();
    }

    return () => {
      alive = false;
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointercancel', onLeave);
      window.removeEventListener(REPLAY_LOADER_EVENT, onReplay);
      inkGl?.dispose();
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
            ? 'radial-gradient(circle at 65% 42%, rgba(96,148,250,0.10), transparent 55%)'
            : 'radial-gradient(circle at 68% 40%, rgba(29,78,216,0.05), transparent 56%)',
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
// 5. MoltenWorksGrid — Blue Interactive Water-Droplet Editorial Programme Grid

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
  /** Editorial grid fields for the Cobalt & Warm White water-lens experience */
  number?: string;
  categoryLabel?: string;
  description?: string;
  details?: string;
  duration?: string;
  audience?: string;
  cost?: string;
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  let truncated = false;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      if (lines.length === maxLines - 1) {
        truncated = true;
        break;
      }
      lines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) {
    let tail = line;
    if (truncated) {
      while (tail.length > 3 && ctx.measureText(`${tail}…`).width > maxWidth) {
        tail = tail.slice(0, -1).trimEnd();
      }
      tail = `${tail}…`;
    }
    lines.push(tail);
  }
  return lines.slice(0, maxLines);
}

const WATER_UNDERLAY_LIGHT = ['#244FC4', '#1E43AD', '#2E5CD6', '#1B3A99'];
const WATER_UNDERLAY_DARK = ['#193A99', '#162F7D', '#244FC4', '#122768'];

export function MoltenWorksGrid({
  items,
  isDark = false,
  footerTile,
}: {
  items: MoltenWorkCard[];
  isDark?: boolean;
  footerTile?: React.ReactNode;
}) {
  const secRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);
  const hasRevealedRef = useRef(false);
  const [revealedId, setRevealedId] = React.useState<string | null>(null);
  const [webglReady, setWebglReady] = React.useState(true);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    hasRevealedRef.current = revealedId !== null;
  }, [revealedId]);

  useEffect(() => {
    const sec = secRef.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;
    const still = prefersReducedMotion();
    const worksGl = makeGl(canvas, INK_FRAG, () => setWebglReady(false));
    if (!worksGl) {
      setWebglReady(false);
      return;
    }
    let dpr = getOptimalDpr();
    const ptsBuf = new Float32Array(64 * 3);
    let box = { w: 1, h: 1 };
    let secRect = sec.getBoundingClientRect();
    let inView = true;
    let pageVisible = !document.hidden;

    const paintTiles = () => {
      if (!worksGl || !canvas) return;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const x = c.getContext('2d');
      if (!x) return;
      x.scale(dpr, dpr);

      const dark = isDarkRef.current;
      x.fillStyle = dark ? '#10245E' : '#244FC4';
      x.fillRect(0, 0, box.w, box.h);

      const palette = dark ? WATER_UNDERLAY_DARK : WATER_UNDERLAY_LIGHT;
      const cards = Array.from(sec.querySelectorAll('[data-mit-card]')) as HTMLElement[];

      cards.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const left = r.left - secRect.left;
        const top = r.top - secRect.top;
        const w = r.width;
        const h = r.height;
        const item = items[i];
        if (!item) return;

        // Subtle deep blue underwater gradient per cell
        const grad = x.createLinearGradient(left, top, left + w, top + h);
        const baseColor = palette[i % palette.length];
        grad.addColorStop(0, baseColor);
        grad.addColorStop(1, dark ? '#0F1B42' : '#1B3A99');

        x.save();
        x.beginPath();
        x.rect(left, top, w + 1, h + 1);
        x.clip();

        x.fillStyle = grad;
        x.fillRect(left, top, w + 1, h + 1);

        // Soft cornflower caustic radial glow
        const caustic = x.createRadialGradient(
          left + w * 0.78,
          top + h * 0.24,
          6,
          left + w * 0.78,
          top + h * 0.24,
          Math.max(w, h) * 0.72
        );
        caustic.addColorStop(0, 'rgba(102, 132, 232, 0.34)');
        caustic.addColorStop(1, 'rgba(102, 132, 232, 0)');
        x.fillStyle = caustic;
        x.fillRect(left, top, w, h);

        // Oversized pale-blue submerged wordmark
        const watermarkWord = (item.title || '').split(' ')[0].toUpperCase();
        x.fillStyle = '#C4D0F5';
        x.globalAlpha = dark ? 0.12 : 0.16;
        x.font = `800 ${Math.max(28, Math.round(w * 0.17))}px 'Plus Jakarta Sans', system-ui, sans-serif`;
        x.textBaseline = 'middle';
        x.fillText(watermarkWord, left + w * 0.04, top + h * 0.56);

        // Crisp submerged programme details revealed strictly under the water droplet
        const padX = Math.min(28, Math.max(18, w * 0.08));
        const padY = Math.min(24, Math.max(16, h * 0.1));
        const contentW = Math.max(100, w - padX * 2);

        x.globalAlpha = 1;
        // Top mono row: programme number + duration
        x.font = `600 10px 'JetBrains Mono', ui-monospace, monospace`;
        x.fillStyle = '#C4D0F5';
        x.textBaseline = 'top';
        const numLabel = item.number || String(i + 1).padStart(2, '0');
        x.fillText(`${numLabel}  /  ${(item.duration || item.meta || 'LIVE TRACK').toUpperCase()}`, left + padX, top + padY);

        // Hidden description body
        const hiddenBody = item.details || item.description || item.subtitle || '';
        x.font = `500 13px 'Inter', system-ui, sans-serif`;
        x.fillStyle = '#FAFAF7';
        const bodyLines = wrapCanvasText(x, hiddenBody, contentW, 4);
        const bodyStartY = top + padY + 26;
        bodyLines.forEach((ln, li) => {
          x.fillText(ln, left + padX, bodyStartY + li * 19);
        });

        // Subtle pale-blue underwater divider
        const divY = top + h - padY - 26;
        x.strokeStyle = 'rgba(196, 208, 245, 0.35)';
        x.lineWidth = 1;
        x.beginPath();
        x.moveTo(left + padX, divY);
        x.lineTo(left + w - padX, divY);
        x.stroke();

        // Bottom audience line
        const audienceText = item.audience ? `FOR: ${item.audience}` : item.kind;
        x.font = `600 10px 'JetBrains Mono', ui-monospace, monospace`;
        x.fillStyle = '#C4D0F5';
        x.textBaseline = 'bottom';
        const audLine = wrapCanvasText(x, audienceText.toUpperCase(), contentW, 1)[0] || '';
        x.fillText(audLine, left + padX, top + h - padY + 2);

        // Crisp cell border line inside water layer
        x.strokeStyle = 'rgba(196, 208, 245, 0.25)';
        x.strokeRect(left + 0.5, top + 0.5, w - 1, h - 1);

        x.restore();
      });

      uploadTex(worksGl, c);
    };

    const updateRect = () => {
      secRect = sec.getBoundingClientRect();
    };

    const layout = () => {
      dpr = getOptimalDpr();
      secRect = sec.getBoundingClientRect();
      box = sizeCanvasToBox(canvas, sec, dpr);
      paintTiles();
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(sec);
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });

    let px = -1e4;
    let py = -1e4;
    let isPointerInside = false;
    let presence = 1;
    let wander = 0.35;
    let canvasCleared = true;

    const finePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const onMove = (e: PointerEvent) => {
      if (!finePointer || e.pointerType === 'touch') return;
      px = e.clientX;
      py = e.clientY;
      secRect = sec.getBoundingClientRect();
      isPointerInside =
        px > secRect.left && px < secRect.right && py > secRect.top && py < secRect.bottom;
    };
    const onLeave = () => {
      px = -1e4;
      py = -1e4;
      isPointerInside = false;
    };

    sec.addEventListener('pointerenter', onMove, { passive: true });
    sec.addEventListener('pointermove', onMove, { passive: true });
    sec.addEventListener('pointerleave', onLeave, { passive: true });
    sec.addEventListener('pointercancel', onLeave, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });

    // Original 10-node spring chain + 2 orbiting satellite droplets
    const chain = Array.from({ length: 10 }, () => ({ x: 0, y: 0 }));
    let chainInit = false;
    let raf = 0;

    const frame = () => {
      raf = 0;
      const r = secRect;
      const tn = performance.now() / 1000;
      const inside =
        finePointer &&
        !hasRevealedRef.current &&
        isPointerInside &&
        px > r.left &&
        px < r.right &&
        py > r.top &&
        py < r.bottom;

      const panelOpen = hasRevealedRef.current;
      const targetPresence = panelOpen ? 0 : 1;
      presence += (targetPresence - presence) * (panelOpen ? 0.18 : 0.14);

      if (presence < 0.008 && panelOpen) {
        if (!canvasCleared) {
          const { gl } = worksGl;
          gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          canvasCleared = true;
          chainInit = false;
        }
        if (!still && inView && pageVisible) raf = requestAnimationFrame(frame);
        return;
      }

      if (r.bottom >= -60 && r.top <= window.innerHeight + 60) {
        if (!still && !inside) wander += 0.0045;
        const vh = window.innerHeight;
        // Stay visibly anchored inside the viewport slice of the grid when idle; track pointer on hover
        const idleX = box.w * (0.5 + 0.32 * Math.sin(wander * 1.9));
        const idleY =
          still
            ? Math.min(box.h * 0.36, Math.max(140, box.h * 0.28))
            : Math.max(
                110,
                Math.min(
                  box.h - 110,
                  clamp01((vh * 0.5 - r.top) / Math.max(1, box.h)) * box.h +
                    Math.sin(wander * 2.8) * Math.min(110, box.h * 0.11)
                )
              );
        const tx = inside ? px - r.left : idleX;
        const ty = inside ? py - r.top : idleY;

        if (!chainInit) {
          chain.forEach((c) => {
            c.x = tx;
            c.y = ty;
          });
          chainInit = true;
        }

        chain.forEach((c, i) => {
          const lead = i === 0 ? { x: tx, y: ty } : chain[i - 1];
          const k = still ? 1 : inside ? (i === 0 ? 0.24 : 0.3) : i === 0 ? 0.075 : 0.2;
          c.x += (lead.x - c.x) * k;
          c.y += (lead.y - c.y) * k;
        });

        // Medium-sized water droplet — always visibly present on the grid at rest
        const tw = still ? 0 : tn;
        const baseRadius = Math.max(78, Math.min(126, Math.min(box.w, 1280) * 0.098));
        const base = baseRadius * Math.min(1, presence * 1.08);

        const blobs = chain.map((c, i) => ({
          x: c.x,
          y: c.y,
          r: base * (1 - i * 0.088) * (1 + 0.07 * Math.sin(tw * 2.4 + i * 1.5)),
        }));

        const head = chain[0];
        for (let j = 0; j < 2; j++) {
          const a2 = tw * (1.05 + j * 0.55) + j * 2.6;
          blobs.push({
            x: head.x + Math.cos(a2) * base * 0.78,
            y: head.y + Math.sin(a2) * base * 0.58,
            r: base * (0.36 - j * 0.07),
          });
        }

        const rimColor: [number, number, number] = isDarkRef.current
          ? [0.06, 0.12, 0.32]
          : [0.14, 0.31, 0.77];

        drawMetaballs(worksGl, dpr, ptsBuf, blobs, 1, [0, 0, 0], rimColor, 0.24, tw);
        canvasCleared = false;
      }

      if (!still && inView && pageVisible) raf = requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (!still && inView && pageVisible && !raf) raf = requestAnimationFrame(frame);
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { rootMargin: '80px' }
    );
    io.observe(sec);
    const onVis = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVis);

    if (still) frame();
    else startLoop();

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('pointerleave', onLeave);
      sec.removeEventListener('pointerenter', onMove);
      sec.removeEventListener('pointermove', onMove);
      sec.removeEventListener('pointerleave', onLeave);
      sec.removeEventListener('pointercancel', onLeave);
      worksGl?.dispose();
    };
  }, [items, isDark]);

  // Repaint theme colors cleanly if user switches Light <-> Dark while mounted
  const gridBg = isDark ? 'bg-[#101624]' : 'bg-[#C4D0F5]';
  const cellBg = isDark
    ? 'bg-[#131926] hover:bg-[#172033]'
    : 'bg-[#F4F7FE] hover:bg-[#EBF0FC]';
  const headingColor = isDark ? 'text-[#FAFAF7]' : 'text-[#171B27]';
  const bodyColor = isDark ? 'text-[#C4D0F5]/80' : 'text-[#364156]';
  const labelColor = isDark ? 'text-[#8FA8F8]' : 'text-[#244FC4]';
  const mutedColor = isDark ? 'text-[#9FB0D8]' : 'text-[#4D5A75]';
  const ruleColor = isDark ? 'border-[#C4D0F5]/18' : 'border-[#C4D0F5]';

  return (
    <div
      ref={secRef}
      className={`relative border ${isDark ? 'border-[#244FC4]/45' : 'border-[#C4D0F5]'} ${gridBg} isolate overflow-hidden`}
      data-water-grid={webglReady ? 'webgl' : 'fallback'}
    >
      {/* Interactive WebGL Water-Droplet Lens Layer — sits above resting text, reveals uTex hidden content strictly inside the droplet */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-[2] pointer-events-none block"
      />

      <ul className="relative z-[1] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px list-none m-0 p-0">
        {items.map((item, idx) => {
          const isOpen = revealedId === item.id;
          const displayNum = item.number || String(idx + 1).padStart(2, '0');
          const displayCategory = item.categoryLabel || item.subtitle;
          const displayCost = item.cost || item.meta;
          const hiddenDetail = item.details || item.description || item.subtitle;

          const cardContent = (
            <div className="h-full min-h-[228px] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono-label ${mutedColor} tabular-nums`}>
                    {displayNum}
                  </span>
                  <span className={`font-mono-label ${labelColor}`}>
                    {displayCategory}
                  </span>
                </div>
                <h3
                  className={`text-lg sm:text-[1.15rem] font-bold tracking-tight ${headingColor} group-hover:text-[#244FC4] ${isDark ? 'group-hover:text-[#7DA0F8]' : ''} transition-colors duration-200`}
                >
                  {item.title}
                </h3>
                <p className={`text-xs sm:text-sm ${bodyColor} leading-relaxed`}>
                  {item.subtitle}
                </p>
              </div>

              <div className={`pt-4 border-t ${ruleColor} flex items-center justify-between gap-3`}>
                <span className={`font-mono-label ${mutedColor} truncate`}>
                  {displayCost}
                </span>
                <span
                  aria-hidden="true"
                  className={`text-sm font-semibold ${mutedColor} group-hover:text-[#244FC4] ${isDark ? 'group-hover:text-[#7DA0F8]' : ''} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0`}
                >
                  ↗
                </span>
              </div>
            </div>
          );

          return (
            <li
              key={item.id}
              data-mit-card=""
              className={`group relative ${cellBg} transition-colors duration-200`}
            >
              {item.external ? (
                <a
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244FC4]"
                >
                  {cardContent}
                </a>
              ) : (
                <Link
                  to={item.to}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#244FC4]"
                >
                  {cardContent}
                </Link>
              )}

              {/* Accessible tap / keyboard / reduced-motion reveal button for hidden layer */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={
                  isOpen
                    ? `Close details for ${item.title}`
                    : `Peek details for ${item.title}`
                }
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setRevealedId((prev) => (prev === item.id ? null : item.id));
                }}
                className={`absolute z-[4] px-3 py-0.5 rounded-full text-[11px] font-medium border transition-all duration-200 cursor-pointer ${
                  isOpen
                    ? 'top-4 right-4 bg-[#FAFAF7] text-[#244FC4] border-[#FAFAF7] opacity-100'
                    : `bottom-[1.3rem] right-12 lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100 ${
                        isDark
                          ? 'bg-[#131926]/92 text-[#C4D0F5] border-[#6684E8]/45 hover:bg-[#244FC4] hover:text-[#FAFAF7]'
                          : 'bg-[#FAFAF7]/92 text-[#244FC4] border-[#C4D0F5] hover:bg-[#244FC4] hover:text-[#FAFAF7]'
                      }`
                }`}
              >
                {isOpen ? 'Close' : 'Peek'}
              </button>

              {/* Inline Cobalt hidden-detail reveal panel (for touch/mobile, keyboard, and WebGL fallback) */}
              {isOpen && (
                <div
                  className="absolute inset-0 z-[3] bg-[#244FC4] text-[#FAFAF7] p-6 sm:p-7 flex flex-col justify-between gap-4 border border-[#6684E8]/50"
                  role="region"
                  aria-label={`${item.title} hidden programme details`}
                >
                  <div className="space-y-2.5">
                    <span className="font-mono-label text-[#C4D0F5] block pr-20 truncate">
                      {displayNum} / {item.duration || item.meta}
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#FAFAF7]">
                      {hiddenDetail}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#C4D0F5]/35 flex items-center justify-between gap-3">
                    <span className="font-mono-label text-[#C4D0F5] truncate">
                      {item.audience || item.kind}
                    </span>
                    <Link
                      to={item.to}
                      className="font-mono-label text-[#FAFAF7] underline underline-offset-4 shrink-0 hover:text-[#C4D0F5]"
                    >
                      Open ↗
                    </Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}

        {footerTile}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. MoltenFooterShell — Obsidian-Navy footer with 3D-shaded pouring Cobalt ink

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
    let dpr = getOptimalDpr();
    const ptsBuf = new Float32Array(64 * 3);
    let footBox = { w: 1, h: 1 };
    let footRect = foot.getBoundingClientRect();
    let inView = true;
    let pageVisible = !document.hidden;

    const paintSignMask = () => {
      if (!footGl || !canvas) return;
      const c = document.createElement('canvas');
      c.width = canvas.width;
      c.height = canvas.height;
      const x = c.getContext('2d');
      if (!x) return;
      paintText(x, sign, footRect, dpr);
      uploadTex(footGl, c);
    };

    const updateRect = () => {
      footRect = foot.getBoundingClientRect();
    };

    const layout = () => {
      dpr = getOptimalDpr();
      footRect = foot.getBoundingClientRect();
      footBox = sizeCanvasToBox(canvas, foot, dpr);
      paintSignMask();
    };
    layout();
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(() => alive && layout());
    const ro = new ResizeObserver(layout);
    ro.observe(foot);
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });

    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    const onLeave = () => {
      px = -1e4;
      py = -1e4;
      lastPx = -1e4;
      lastPy = -1e4;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('pointercancel', onLeave, { passive: true });

    const trail: BlobPt[] = [];
    const pushTrail = (x: number, y: number, r: number, hold: number) => {
      trail.push({ x, y, r, born: performance.now() / 1000, hold });
      if (trail.length > 50) trail.shift();
    };

    let raf = 0;
    const frame = () => {
      raf = 0;
      const r = footRect;
      if (footGl && r.bottom >= -50 && r.top <= window.innerHeight + 50) {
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

        drawMetaballs(footGl, dpr, ptsBuf, blobs.slice(0, 64), 0, COBALT_DARK_INK, COBALT_DARK_RIM, 0.28, tn);
      }
      if (!still && alive && inView && pageVisible) raf = requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (!still && alive && inView && pageVisible && !raf) raf = requestAnimationFrame(frame);
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { rootMargin: '80px' }
    );
    io.observe(foot);
    const onVis = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVis);

    if (still) frame();
    else startLoop();

    return () => {
      alive = false;
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointercancel', onLeave);
      footGl?.dispose();
    };
  }, []);

  return (
    <footer
      ref={footRef}
      id="mit-contact"
      className="relative bg-[#0F131A] text-[#6094FA] isolate overflow-hidden mt-20 no-print"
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
            className="font-heading font-extrabold uppercase whitespace-nowrap tracking-[-0.045em] leading-[0.86] text-[#6094FA] select-none m-0"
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

// ---------------------------------------------------------------------------
// 7. CobaltDropOverlay — Restored interactive 3D-shaded Cobalt water-drop layer
// Uses the ORIGINAL INK_FRAG metaball shader with heightfield normals, Blinn-Phong
// wet specular highlights, Fresnel rim bounce, thin-film iridescent refraction,
// hanging sinusoidal liquid drop, Catmull-Rom intro swoosh, velocity-reactive
// pointer trail + satellite droplets, and gentle touch-tap ripples.

export function CobaltDropOverlay({
  isDark = false,
  className = '',
  opacity = 0.92,
}: {
  isDark?: boolean;
  className?: string;
  opacity?: number;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fallbackRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    if (!wrap || !canvas) return;

    const showFallback = (show: boolean) => {
      if (fallback) fallback.style.opacity = show ? '1' : '0';
      canvas.style.display = show ? 'none' : 'block';
    };

    const inkGl = makeGl(canvas, INK_FRAG, () => showFallback(true));
    if (!inkGl) {
      showFallback(true);
      return;
    }
    showFallback(false);

    const still = prefersReducedMotion();
    let alive = true;
    let dpr = getOptimalDpr();
    const ptsBuf = new Float32Array(64 * 3);
    let box = { w: 1, h: 1 };
    let rect = wrap.getBoundingClientRect();
    let inView = true;
    let pageVisible = !document.hidden;

    const updateRect = () => {
      rect = wrap.getBoundingClientRect();
    };

    const layout = () => {
      dpr = getOptimalDpr();
      rect = wrap.getBoundingClientRect();
      box = sizeCanvasToBox(canvas, wrap, dpr);
      if (still) drawFrame(performance.now() / 1000, true);
    };

    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    const trail: BlobPt[] = [];

    const pushTrail = (x: number, y: number, r: number, hold: number, born = performance.now() / 1000) => {
      trail.push({ x, y, r, born, hold });
      if (trail.length > 48) trail.shift();
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };

    const onTap = (e: PointerEvent) => {
      if (still) return;
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx < 0 || ly < 0 || lx > box.w || ly > box.h) return;
      const tn = performance.now() / 1000;
      const unit = Math.max(0.55, Math.min(1.05, box.w / 1280));
      // Gentle ripple cluster without blocking vertical scroll
      pushTrail(lx, ly, 24 * unit, 0.44, tn);
      for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
        pushTrail(
          lx + Math.cos(ang) * 28 * unit,
          ly + Math.sin(ang) * 28 * unit,
          (9 + Math.random() * 5) * unit,
          0.34,
          tn + i * 0.02
        );
      }
    };

    const onLeave = () => {
      px = -1e4;
      py = -1e4;
      lastPx = -1e4;
      lastPy = -1e4;
    };

    const t0 = performance.now() / 1000;
    let swooshU = 0;

    const drawFrame = (tn: number, staticOnly = false) => {
      const unit = Math.max(0.52, Math.min(1.05, box.w / 1240));
      const blobs: { x: number; y: number; r: number }[] = [];

      // Hanging sinusoidal liquid drop anchored near upper-right / upper-center edge
      // so Hero headline copy on the left stays crisp and unobstructed.
      const dropCount = staticOnly ? 9 : 13;
      const tElapsed = staticOnly ? 10 : tn - t0;
      const dropK = staticOnly ? 1 : easeOut3(span(tElapsed, [0, 0.65]));
      for (let j = 0; j < dropCount; j++) {
        const u = j / (dropCount - 1);
        const wob = staticOnly ? 0 : Math.sin(tn * 1.5 - u * 4.0) * 6.5 * (1 - u);
        blobs.push({
          x: box.w * (0.56 + 0.12 * u) + wob,
          y:
            box.h * (0.04 + 0.16 * u - 0.04 * u * u) +
            (staticOnly ? 0 : Math.sin(tn * 1.9 - u * 2.8) * 3.5 * u),
          r: Math.max(11, 34 * (1 - u * 0.85)) * unit * dropK,
        });
      }

      // Secondary calm ambient satellite drop at bottom-left corner edge
      blobs.push({
        x: box.w * 0.06 + (staticOnly ? 0 : Math.sin(tn * 0.7) * 5),
        y: box.h * 0.92 + (staticOnly ? 0 : Math.cos(tn * 0.8) * 4),
        r: 22 * unit,
      });

      if (!staticOnly) {
        // Gentle intro Catmull-Rom swoosh arcing across the upper stage
        if (tElapsed < 1.35) {
          const u = easeInOut3(span(tElapsed, [0.1, 1.25]));
          const step = 34 * unit;
          while (swooshU < u) {
            const p = swooshAt(swooshU);
            const hx = p[0] * box.w * 0.78 + box.w * 0.16;
            const hy = p[1] * box.h * 0.56 + box.h * 0.06;
            const last = trail[trail.length - 1];
            if (!last || Math.hypot(last.x - hx, last.y - hy) >= step) {
              pushTrail(
                hx,
                hy,
                22 * unit * (0.85 + 0.2 * Math.sin(swooshU * 9)),
                0.75,
                tn
              );
            }
            swooshU += 0.008;
          }
        }

        // Velocity-reactive pointer trail + fast-flick satellite droplets
        const lx = px - rect.left;
        const ly = py - rect.top;
        if (lx > 0 && ly > 0 && lx < box.w && ly < box.h) {
          const d = Math.hypot(px - lastPx, py - lastPy);
          if (d > 10) {
            const speed = Math.min(1, d / 50);
            const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 18));
            for (let s2 = 1; s2 <= steps; s2++) {
              const f = s2 / steps;
              const bx = lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f);
              const by = lastPx < -1e3 ? ly : ly - (py - lastPy) * (1 - f);
              pushTrail(bx, by, (18 + 14 * speed) * unit, 0.46, tn);
            }
            if (speed > 0.6) {
              const ang = Math.atan2(py - lastPy, px - lastPx) + (Math.random() - 0.5) * 1.6;
              pushTrail(
                lx + Math.cos(ang) * 30 * unit,
                ly + Math.sin(ang) * 30 * unit,
                (8 + 6 * Math.random()) * unit,
                0.32,
                tn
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
          blobs.push({ x: b.x, y: b.y + (1 - k) * 18 * unit, r: b.r * Math.sqrt(k) });
        }
      }

      const inkRgb = isDarkRef.current ? COBALT_DARK_INK : COBALT_LIGHT_INK;
      const rimRgb = isDarkRef.current ? COBALT_DARK_RIM : COBALT_LIGHT_RIM;
      const shadowAmt = isDarkRef.current ? 0.28 : 0.26;
      drawMetaballs(inkGl, dpr, ptsBuf, blobs.slice(-64), 0, inkRgb, rimRgb, shadowAmt, tn);
    };

    layout();

    const ro = new ResizeObserver(layout);
    ro.observe(wrap);
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onTap, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('pointercancel', onLeave, { passive: true });

    let raf = 0;
    const tick = () => {
      raf = 0;
      if (!alive || !inView || !pageVisible) return;
      drawFrame(performance.now() / 1000, false);
      raf = requestAnimationFrame(tick);
    };
    const startLoop = () => {
      if (!still && alive && inView && pageVisible && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };
    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) startLoop();
        else stopLoop();
      },
      { rootMargin: '60px' }
    );
    io.observe(wrap);

    const onVis = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVis);

    if (still) {
      drawFrame(0, true);
    } else {
      startLoop();
    }

    return () => {
      alive = false;
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onTap);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointercancel', onLeave);
      inkGl.dispose();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
    >
      {/* Graceful CSS static glossy Cobalt drop fallback when WebGL is unavailable */}
      <div
        ref={fallbackRef}
        className="pointer-events-none absolute right-[28%] top-[3%] w-16 h-20 transition-opacity duration-300"
        style={{
          opacity: 0,
          borderRadius: '52% 48% 58% 42% / 38% 36% 64% 62%',
          background: isDark
            ? 'radial-gradient(circle at 32% 28%, rgba(219,234,254,0.92) 0%, #6094FA 38%, #1D4ED8 100%)'
            : 'radial-gradient(circle at 32% 28%, rgba(147,197,253,0.95) 0%, #1D4ED8 46%, #1E3A8A 100%)',
          boxShadow: isDark
            ? '0 14px 28px rgba(15,19,26,0.45), inset 0 2px 6px rgba(255,255,255,0.45)'
            : '0 12px 24px rgba(18,21,28,0.24), inset 0 2px 6px rgba(147,197,253,0.65)',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none w-full h-full block"
      />
    </div>
  );
}
