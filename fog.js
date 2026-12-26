// "Drifting Fog - Mouse Repel": the shader from the Figma file, moved from WGSL to WebGL line for line.
// Settings are the ones on the two fog layers in Figma.
const FOG = {
  behind: { density: 1.5, scale: 1.1, softness: 1, speed: 0.23, direction: 0, radius: 18, strength: 1.14, trail: 0.29, color: [0.86, 0.88, 0.9, 1] },
  front: { density: 0.4, scale: 4.3, softness: 1, speed: 0.6, direction: 0, radius: 18, strength: 0.9, trail: 0.29, color: [0.86, 0.88, 0.9, 0.9] },
};
function createFog(behind, front) {
  const gl = document.createElement('canvas').getContext('webgl', { premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, make(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, make(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 uv;
uniform vec4 a,b,col,c; // a: size, time, density | b: mouse, radius, strength | c: scale, speed, direction, softness
float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p),w=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),w.x),mix(hash2(i+vec2(0.,1.)),hash2(i+vec2(1.,1.)),w.x),w.y);}
float fbm(vec2 p){float amp=.5,sum=0.;mat2 rot=mat2(.8,.6,-.6,.8);
  for(int i=0;i<6;i++){sum+=amp*vnoise(p);p=rot*p*2.02+vec2(1.7,9.2);amp*=.5;}return sum;}
void main(){
  float t=a.z,asp=a.x/max(a.y,1.);vec2 p=vec2(uv.x*asp,uv.y),mp=vec2(b.x*asp,b.y);float r=max(b.z,.001),strength=b.w;
  vec2 d=p-mp;float dist=length(d);vec2 dir=d/max(dist,.0001);float fall=exp(-(dist*dist)/(r*r));vec2 swirl=vec2(-dir.y,dir.x)*.35;
  vec2 pw=p-(dir+swirl)*fall*strength*r*1.4,flow=vec2(cos(c.z),sin(c.z))*t*c.y,sp=pw*c.x;
  vec2 q=vec2(fbm(sp-flow*.6),fbm(sp+vec2(5.2,1.3)-flow*.4+vec2(0.,t*c.y*.15)));
  vec2 rr=vec2(fbm(sp+1.7*q+vec2(1.7,9.2)-flow*.9),fbm(sp+1.7*q+vec2(8.3,2.8)-flow*.7));
  float f=fbm(sp+2.*rr-flow),fog=smoothstep(.5-c.w*.45,.5+c.w*.45,f)*a.w;
  float clearing=1.-smoothstep(r*.15,r,dist);
  fog=clamp(fog*(1.-clamp(clearing*strength*.85,0.,1.)),0.,1.)*col.a;
  gl_FragColor=vec4(col.rgb*fog,fog);}`));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['a', 'b', 'col', 'c'].map((k) => [k, gl.getUniformLocation(pr, k)]));
  const layers = [[behind, FOG.behind], [front, FOG.front]].map(([el, set]) => ({ el, ctx: el.getContext('2d'), set, x: 0.5, y: 0.5, on: 0, had: false }));
  let W = 0, H = 0;
  return {
    size(w, h) { const k = Math.min(1, 820 / w); W = Math.max(2, Math.round(w * k)); H = Math.max(2, Math.round(h * k)); gl.canvas.width = W; gl.canvas.height = H; gl.viewport(0, 0, W, H); layers.forEach((l) => { l.el.width = W; l.el.height = H; }); },
    // mouse: position on the page as 0..1 in both directions, or null
    draw(seconds, dt, mouse) {
      const ms = Math.min(dt * 1000, 100);
      for (const l of layers) {
        const s = l.set, inside = mouse && mouse.x >= -0.1 && mouse.x <= 1.1 && mouse.y >= -0.1 && mouse.y <= 1.1;
        if (inside) {
          if (!l.had) { l.x = mouse.x; l.y = mouse.y; l.had = true; }
          const k = 1 - Math.exp(-ms * (0.004 + (1 - s.trail) * 0.03)); l.x += (mouse.x - l.x) * k; l.y += (mouse.y - l.y) * k;
        } else l.had = false;
        l.on += ((inside ? 1 : 0) - l.on) * (1 - Math.exp(-ms * 0.006));
        gl.uniform4f(U.a, W, H, seconds, s.density); gl.uniform4f(U.b, l.x, l.y, s.radius / 100 * Math.min(W, H) / H, s.strength * l.on);
        gl.uniform4f(U.col, ...s.color); gl.uniform4f(U.c, s.scale, s.speed, s.direction * Math.PI / 180, s.softness);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        l.ctx.clearRect(0, 0, W, H); l.ctx.drawImage(gl.canvas, 0, 0);
      }
    },
  };
}
