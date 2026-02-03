import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Color, Triangle } from "ogl";

interface AuroraProps {
    colorStops?: string[];
    amplitude?: number;
    blend?: number;
    timeSpeed?: number;
    className?: string; // Added className prop
}

const VERT = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;
uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform float uBlend;
in vec2 vUv;
out vec4 fragColor;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
    float noise = snoise(vec2(vUv.x * 2.0 + uTime * 0.1, vUv.y * 2.0 - uTime * 0.2));
    
    // Mix based on UV Y and noise
    float mixVal = vUv.y + noise * uAmplitude;
    mixVal = clamp(mixVal, 0.0, 1.0);
    
    vec3 c1 = mix(uColorStops[0], uColorStops[1], smoothstep(0.0, 0.5, mixVal));
    vec3 c2 = mix(uColorStops[1], uColorStops[2], smoothstep(0.5, 1.0, mixVal));
    vec3 finalColor = mix(c1, c2, step(0.5, mixVal));
    
    // Soft blend with background
    finalColor = mix(finalColor, vec3(0.0), 1.0 - uBlend); // Fade out based on blend
    
    fragColor = vec4(finalColor, 1.0);
}
`;

export default function Aurora({
    colorStops = ["#fb0404", "#160808", "#080808"],
    amplitude = 1.0,
    blend = 0.5,
    timeSpeed = 0.5, // Reduced speed
    className = "",
}: AuroraProps) {
    const ctnRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ctnRef.current) return;
        const ctn = ctnRef.current;

        const renderer = new Renderer({
            alpha: true,
            premultipliedAlpha: false,
            dpr: 1 // Keep strict 1 dpr for performance and consistency
        });
        const gl = renderer.gl;
        gl.clearColor(0, 0, 0, 0);

        // Initial resize to append canvas
        function resize() {
            if (!ctn) return;
            const { clientWidth, clientHeight } = ctn;
            renderer.setSize(clientWidth, clientHeight);
        }
        window.addEventListener("resize", resize);
        resize();
        ctn.appendChild(gl.canvas);

        const geometry = new Triangle(gl);

        // Convert hex colors to vec3
        const c1 = new Color(colorStops[0]);
        const c2 = new Color(colorStops[1]);
        const c3 = new Color(colorStops[2]);

        const program = new Program(gl, {
            vertex: VERT,
            fragment: FRAG,
            uniforms: {
                uTime: { value: 0 },
                uAmplitude: { value: amplitude },
                uColorStops: { value: [c1, c2, c3] },
                uBlend: { value: blend },
            },
        });

        const mesh = new Mesh(gl, { geometry, program });
        let animationId: number;
        let time = 0;

        function update(t: number) {
            animationId = requestAnimationFrame(update);
            time += 0.005 * timeSpeed;
            program.uniforms.uTime.value = time;
            renderer.render({ scene: mesh });
        }
        animationId = requestAnimationFrame(update);

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animationId);
            if (ctn && gl.canvas.parentNode === ctn) {
                ctn.removeChild(gl.canvas);
            }
            const extension = gl.getExtension('WEBGL_lose_context');
            if (extension) extension.loseContext();
        };
    }, [colorStops, amplitude, blend, timeSpeed]);

    return <div ref={ctnRef} className={`w-full h-full ${className}`} />;
}
