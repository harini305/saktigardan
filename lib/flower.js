// A 3D hibiscus in plain WebGL2. It opens over photo A, and photo B is seen through its throat as the view passes inside.
const SEG = 44;
const COVER = `vec2 cover(vec2 uv,float ia,float a,vec2 f){vec2 s=ia>a?vec2(a/ia,1.):vec2(1.,ia/a);return (uv-f)*s+f;}`;
const QV = `#version 300 es
in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,.999,1.);}`;
const QF = `#version 300 es
precision highp float;in vec2 uv;out vec4 o;uniform sampler2D tex;uniform float ia,asp;uniform vec2 f;uniform vec3 sh[3];${COVER}
void main(){vec2 t=cover(uv,ia,asp,f);vec3 c=texture(tex,vec2(t.x,1.-t.y)).rgb;vec2 q=(uv*2.-1.)*vec2(asp,1.);float d=0.;
for(int i=0;i<3;i++)if(sh[i].z>.001)d=max(d,1.-smoothstep(sh[i].z*.5,sh[i].z*1.5,length(q-sh[i].xy-vec2(.05,-.08)*sh[i].z)));o=vec4(c*(1.-.5*d),1.);}`;
const PRJ = `uniform mat3 R;uniform vec2 c;uniform float s,asp;vec4 prj(vec3 p){p=R*p*s;float q=3./max(.7,3.-min(p.z,2.2));return vec4((c+p.xy*q)/vec2(asp,1.),clamp(-p.z*.12,-.95,.95),1.);}`;
const PV = `#version 300 es
in vec2 p;uniform float k,op,th0;out vec2 g;out vec3 n;${PRJ}
vec3 P(float u,float v){float a=abs(v),L=1.-.24*pow(a,2.4)+.035*sin(v*15.+th0*3.)*u,t=u*L,f0=mix(.05,.86,op),b=mix(.12,.95,op);
float r=k+(cos(f0)-cos(f0+b*t))/b,z=(sin(f0+b*t)-sin(f0))/b,th=th0+v*mix(.70,.82,smoothstep(0.,.6,u))+(1.-op)*t*1.5;
z+=v*.13*t+op*u*u*(.055*sin(v*12.+th0*5.)+.03*sin(v*23.+th0*2.))*(.25+a);return vec3(cos(th)*r,sin(th)*r,z);}
void main(){float u=p.x,v=p.y;vec3 q=P(u,v);n=R*normalize(cross(P(u+.012,v)-q,P(u,v+.012)-q));g=p;gl_Position=prj(q);}`;
const PF = `#version 300 es
precision highp float;in vec2 g;in vec3 n;out vec4 o;
void main(){float u=g.x,v=g.y;vec3 N=normalize(n);if(N.z<0.)N=-N;vec3 L=normalize(vec3(-.45,.7,.62));float d=max(0.,dot(N,L)),sp=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),22.);
float w=v*(8.+3.*u)+.5,ve=abs(fract(w)-.5)*2.,vein=1.-smoothstep(0.,.17,1.-ve),fine=abs(fract(v*21.+u*2.5*sign(v)+.5)-.5)*2.;
vein=max(vein,.45*(1.-smoothstep(0.,.2,1.-fine)))*smoothstep(.02,.25,u)*(1.-u*.55);
vec3 c=mix(vec3(.30,.012,.03),vec3(.80,.085,.055),smoothstep(0.,.34,u));c=mix(c,vec3(.95,.27,.17),smoothstep(.45,1.,u)*.75);c*=1.-.26*vein;
c=c*(.42+.78*d)+vec3(.30,.05,.02)*(1.-d)*u*.6+vec3(1.,.72,.62)*sp*.28;c*=1.-.32*smoothstep(.72,1.,abs(v))*(1.-u);o=vec4(c,1.);}`;
const DV = `#version 300 es
in vec2 p;uniform float k;${PRJ}void main(){float r=p.x*k*1.06;gl_Position=prj(vec3(cos(p.y)*r,sin(p.y)*r,-.03));}`;
const DF = `#version 300 es
precision highp float;out vec4 o;uniform sampler2D tex;uniform float ia,asp;uniform vec2 f,res;${COVER}
void main(){vec2 t=cover(gl_FragCoord.xy/res,ia,asp,f);o=vec4(texture(tex,vec2(t.x,1.-t.y)).rgb,1.);}`.replace('ia,asp;', 'ia;uniform float asp;');
const SV = `#version 300 es
in vec3 p;uniform float op,px;out float m;${PRJ}void main(){gl_Position=prj(p*vec3(1.,1.,mix(.6,1.,op)));gl_PointSize=px*s*(.05+.02*fract(p.x*91.));m=p.z;}`;
const SF = `#version 300 es
precision highp float;in float m;out vec4 o;uniform int dots;uniform float al;
void main(){vec3 c=mix(vec3(.62,.05,.06),vec3(.93,.45,.33),m);if(dots==1){vec2 q=gl_PointCoord*2.-1.;if(dot(q,q)>1.)discard;c=vec3(.93,.66,.2)*(1.15-.6*length(q-vec2(-.3,-.35)));}o=vec4(c,al);}`;
const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

export function flower(cv) {
  const gl = cv.getContext('webgl2', { antialias: true, alpha: true }); if (!gl) return null;
  const mk = (v, f) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); });
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; return { p, u: (n) => (n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n))) };
  };
  const buf = (d, n, idx) => {
    const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, n, gl.FLOAT, false, 0, 0);
    if (idx) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW); } return { a, n: idx ? idx.length : d.length / n };
  };
  const grid = (w, h, fn) => { const d = [], x = []; for (let i = 0; i <= w; i++) for (let j = 0; j <= h; j++) d.push(...fn(i / w, j / h)); for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { const a = i * (h + 1) + j, b = a + h + 1; x.push(a, b, a + 1, b, b + 1, a + 1); } return [d, x]; };
  let Q, T, D, S; try { Q = mk(QV, QF); T = mk(PV, PF); D = mk(DV, DF); S = mk(SV, SF); } catch (e) { console.warn('flower', e.message); return null; }
  const way = (u) => [0.16 * u * u, 0.1 * Math.sin(u * 2), u * 1.02], mesh = (w, h, n, fn) => { const [d, x] = grid(w, h, fn); return buf(d, n, x); };
  const quad = buf([-1, -1, 1, -1, -1, 1, 1, 1], 2), petal = mesh(SEG, SEG, 2, (a, b) => [a, b * 2 - 1]), disc = mesh(1, 72, 2, (a, b) => [a, b * Math.PI * 2]);
  const tube = mesh(20, 10, 3, (a, b) => { const c = way(a), r = 0.034 - 0.014 * a; return [c[0] + Math.cos(b * 6.2832) * r, c[1] + Math.sin(b * 6.2832) * r, c[2]]; });
  const pd = []; for (let i = 0; i < 70; i++) { const c = way(0.5 + (0.5 * i) / 70), a = i * 2.4, r = 0.045 + (0.04 * ((i * 7) % 5)) / 5; pd.push(c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2]); } const dots = buf(pd, 3);
  const tex = (img) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return { t, r: img.naturalWidth / img.naturalHeight }; };
  const rot = (x, y, z) => { const [a, b, c, d, e, f] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)]; return [c * e, a * f + b * d * e, b * f - a * d * e, -c * f, a * e - b * d * f, b * e + a * d * f, d, -b * c, a * c]; };
  return {
    tex, kill: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
    // e runs 0 to 1. fl: flowers with x, y (-1 to 1), tilt, spin, late, size
    draw(A, B, fa, fb, e, fl) {
      const dpr = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const asp = W / H, end = e >= 1; gl.viewport(0, 0, W, H); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const st = fl.map((f) => { const t = Math.min(1, Math.max(0, (e - f.late) / (1 - f.late))); return { f, t, s: t > 0 ? 0.001 + 0.62 * (1 - (1 - Math.min(1, t / 0.42)) ** 3) * (f.size || 1) + 6.6 * Math.max(0, (t - 0.36) / 0.64) ** 2.5 : 0, op: ease(0.06, 0.46, t), k: ease(0.4, 0.98, t), x: f.x * asp, y: f.y }; });
      const sh = new Float32Array(9); if (!end) st.forEach((q, i) => sh.set([q.x, q.y, q.s], i * 3));
      gl.useProgram(Q.p); gl.bindTexture(gl.TEXTURE_2D, (end ? B : A).t); gl.uniform1f(Q.u('ia'), (end ? B : A).r); gl.uniform1f(Q.u('asp'), asp); gl.uniform2fv(Q.u('f'), end ? fb : fa); gl.uniform3fv(Q.u('sh[0]'), sh);
      gl.depthMask(false); gl.bindVertexArray(quad.a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true); if (end) return;
      for (const q of st) {
        if (!q.s) continue; const calm = 1 - ease(0.35, 0.8, q.t), R = rot(q.f.tilt[0] * calm, q.f.tilt[1] * calm, q.f.spin * (q.t * 1.5 - 1));
        const com = (G) => { gl.useProgram(G.p); gl.uniformMatrix3fv(G.u('R'), false, R); gl.uniform2f(G.u('c'), q.x, q.y); gl.uniform1f(G.u('s'), q.s); gl.uniform1f(G.u('asp'), asp); gl.uniform1f(G.u('k'), q.k); gl.uniform1f(G.u('op'), q.op); };
        if (q.k > 0.001) { com(D); gl.bindTexture(gl.TEXTURE_2D, B.t); gl.uniform1f(D.u('ia'), B.r); gl.uniform2fv(D.u('f'), fb); gl.uniform2f(D.u('res'), W, H); gl.bindVertexArray(disc.a); gl.drawElements(gl.TRIANGLES, disc.n, gl.UNSIGNED_SHORT, 0); }
        com(T); gl.bindVertexArray(petal.a); for (let i = 0; i < 5; i++) { gl.uniform1f(T.u('th0'), i * 1.25664 + 0.3); gl.drawElements(gl.TRIANGLES, petal.n, gl.UNSIGNED_SHORT, 0); }
        const al = 1 - ease(0.02, 0.2, q.k); if (al < 0.01) continue;
        com(S); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(S.u('al'), al); gl.uniform1f(S.u('px'), H / 2); gl.uniform1i(S.u('dots'), 0); gl.bindVertexArray(tube.a); gl.drawElements(gl.TRIANGLES, tube.n, gl.UNSIGNED_SHORT, 0);
        gl.uniform1i(S.u('dots'), 1); gl.bindVertexArray(dots.a); gl.drawArrays(gl.POINTS, 0, dots.n); gl.disable(gl.BLEND);
      }
    },
  };
}
