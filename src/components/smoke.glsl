#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 result;

uniform sampler2D turbulence;
uniform sampler2D previous;
uniform float aspect;
uniform float time;
uniform float dt;
uniform float scroll;
uniform float shift;
uniform bool initialize;
uniform bool display;

// Noise channels share a seamless lattice but evolve in different directions.
vec2 field(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.0-2.0*f);
  return texture(turbulence, (i+f+0.5)/256.0).rg - 0.5;
}

const mat2 turn = mat2(.8,.6,-.6,.8);
vec2 fractal(vec2 p) {
  vec2 n = field(p);
  p = turn*p*2.07;
  n += .51*field(p);
  p = turn*p*2.04;
  n += .26*field(p);
  p = turn*p*2.11;
  n += .13*field(p);
  n += .065*field(turn*p*2.05);
  return n;
}

// Large billows break up into finer filaments as the air moves past them.
vec2 source(vec2 p) {
  vec2 a = fractal(p*2.35 + vec2(.041*time,.021*time));
  vec2 b = fractal(3.1*p + 1.14*a + vec2(-.031*time,.019*time));
  vec2 c = fractal(5.2*p + 1.32*b + a);
  vec2 folds = .55*a + .52*b + .34*c;
  return smoothstep(vec2(.075), vec2(.58), folds)
    + .26*exp(-abs(b+.58*c)*12.0) * smoothstep(vec2(-.18),vec2(.26),a);
}

// A stream function gives divergence-free motion. Its perpendicular gradient
// turns the smoke around eddies instead of pulling it into their centers.
vec2 wind(vec2 p) {
  vec2 q = p * 3.1 + vec2(time*.047, -time*.053);
  vec2 perturb = field(q*.55);
  q += .42*perturb;
  vec2 v = vec2(0.);
  float amplitude = .034;
  for (int i = 0; i < 4; ++i) {
    vec2 k = floor(q), u = fract(q);
    vec2 f = u*u*(3.-2.*u), df = 6.*u*(1.-u);
    vec4 n = vec4(texelFetch(turbulence, ivec2(k)&255, 0).r,
                  texelFetch(turbulence, (ivec2(k)+ivec2(1,0))&255, 0).r,
                  texelFetch(turbulence, (ivec2(k)+ivec2(0,1))&255, 0).r,
                  texelFetch(turbulence, (ivec2(k)+ivec2(1,1))&255, 0).r);
    vec2 gradient = df * vec2(mix(n.y-n.x,n.w-n.z,f.y),mix(n.z-n.x,n.w-n.y,f.x));
    v += amplitude*vec2(gradient.y,-gradient.x);
    q = 2.13*q + vec2(15.7, 7.3) + float(i)*vec2(.04,-.045)*time;
    amplitude *= .62;
  }
  v.x += .018*sin(p.y*4.2-time*.27) + .048*perturb.x;
  v.y += .042 + .042*perturb.y;
  return v;
}

void main() {
  vec2 size = vec2(aspect, 1.);
  vec2 p = (uv-.5)*size;
  p.y -= scroll;
  if (display) {
    vec2 density = texture(previous,uv).rg;
    float side = smoothstep(.12,.54,abs(uv.x-.5));
    float glow = .5 + .5*sin(3.6*p.x-2.4*p.y+time*.24);
    // Warm light catches the thin leading edges. Keep the deeper haze neutral.
    vec3 light = mix(vec3(.62,.63,.69), vec3(1.,.84,.59), .29+.67*glow);
    vec2 q = p - vec2(.024*sin(.29*time), time*.044);
    vec2 wisps = fractal(3.6*q+vec2(.018*time,.007*time));
    vec2 grain = fractal(8.*q+1.6*wisps);
    float veil = abs(grain.x + .56*wisps.y + .18*grain.y);
    float strands = exp(-6.*veil);
    float d = .82*density.r + .42*density.g;
    d *= clamp(.88+.62*grain.y+.32*wisps.x,.36,1.36);
    d += (.055 + .65*d) * strands;
    float strength = (1.-exp(-1.48*d)) * (.17+.19*side);
    result = vec4(light * strength,1.);
    return;
  }

  vec2 incoming = source(p - vec2(.035*sin(.24*time),time*.036));
  if (initialize) {
    result = vec4(incoming,0.,1.);
    return;
  }
  vec2 flow = wind(p);
  vec2 drift = (flow*dt + vec2(0.,shift))/size;
  vec2 from = uv - drift;
  vec2 d = texture(previous,from).rg;
  // The slower background layer follows a separate current.
  d.g = texture(previous,uv-drift*.69-vec2(.012*dt/aspect,.31*shift)).g;
  vec2 edge = min(from,1.-from)*size;
  float supply = 1. - smoothstep(0.,.055,min(edge.x,edge.y));
  float rate = .45 + .41*(1.-smoothstep(.0,.38,uv.y));
  d = mix(d,incoming,max(supply,1.-exp(-rate*dt)));
  result = vec4(d,0.,1.);
}

