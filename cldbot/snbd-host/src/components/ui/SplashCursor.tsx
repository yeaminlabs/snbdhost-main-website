import { useEffect, useRef } from 'react';

function splashCursorLogic(canvas: HTMLCanvasElement, config: any) {
    const gl = canvas.getContext('webgl2', { alpha: true });
    if (!gl) return;

    // Critical: Enable extensions
    gl.getExtension('EXT_color_buffer_float');
    gl.getExtension('OES_texture_float_linear');

    // Shader Compiler
    function createProgram(vertexShader: string, fragmentShader: string) {
        const program = gl!.createProgram();
        if (!program) return null;

        const vs = createShader(gl!.VERTEX_SHADER, vertexShader);
        const fs = createShader(gl!.FRAGMENT_SHADER, fragmentShader);

        if (!vs || !fs) return null;

        gl!.attachShader(program, vs);
        gl!.attachShader(program, fs);
        gl!.linkProgram(program);

        return program;
    }

    function createShader(type: number, source: string) {
        const shader = gl!.createShader(type);
        if (!shader) return null;
        gl!.shaderSource(shader, source);
        gl!.compileShader(shader);
        return shader;
    }

    // --- SHADERS ---
    const vertexShader = `#version 300 es
    in vec2 aPosition;
    out vec2 vUv;
    out vec2 vL;
    out vec2 vR;
    out vec2 vT;
    out vec2 vB;
    uniform vec2 texelSize;
    void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
    }
    `;

    // FIX: Use decay formula instead of direct multiplication
    const advectionShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uSource;
    uniform vec2 texelSize;
    uniform float dt;
    uniform float dissipation;
    out vec4 fragColor;
    void main () {
        vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
        vec4 result = texture(uSource, coord);
        // Decay formula: result / (1 + dissipation * dt)
        float decay = 1.0 + dissipation * dt; 
        fragColor = result / decay;
    }
    `;

    const divergenceShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    out vec4 fragColor;
    void main () {
        float L = texture(uVelocity, vL).x;
        float R = texture(uVelocity, vR).x;
        float T = texture(uVelocity, vT).y;
        float B = texture(uVelocity, vB).y;
        vec2 C = texture(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }
        float div = 0.5 * (R - L + T - B);
        fragColor = vec4(div, 0.0, 0.0, 1.0);
    }
    `;

    const curlShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    out vec4 fragColor;
    void main () {
        float L = texture(uVelocity, vL).y;
        float R = texture(uVelocity, vR).y;
        float T = texture(uVelocity, vT).x;
        float B = texture(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        fragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
    `;

    const vorticityShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uVelocity;
    uniform sampler2D uCurl;
    uniform float curl;
    uniform float dt;
    out vec4 fragColor;
    void main () {
        float L = texture(uCurl, vL).x;
        float R = texture(uCurl, vR).x;
        float T = texture(uCurl, vT).x;
        float B = texture(uCurl, vB).x;
        float C = texture(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 vel = texture(uVelocity, vUv).xy;
        fragColor = vec4(vel + force * dt, 0.0, 1.0);
    }
    `;

    const pressureShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;
    out vec4 fragColor;
    void main () {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        float C = texture(uPressure, vUv).x;
        float divergence = texture(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        fragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
    `;

    const gradientSubtractShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vL;
    in vec2 vR;
    in vec2 vT;
    in vec2 vB;
    uniform sampler2D uPressure;
    uniform sampler2D uVelocity;
    out vec4 fragColor;
    void main () {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        vec2 velocity = texture(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        fragColor = vec4(velocity, 0.0, 1.0);
    }
    `;

    const splatShader = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;
    out vec4 fragColor;
    void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        fragColor = vec4(base + splat, 1.0);
    }
    `;

    const displayShaderSource = `#version 300 es
    precision highp float;
    in vec2 vUv;
    uniform sampler2D uTexture;
    out vec4 fragColor;
    void main () {
        vec3 c = texture(uTexture, vUv).rgb;
        float a = max(c.r, max(c.g, c.b));
        fragColor = vec4(c, a); // Normal output
    }
    `;

    let pointer = { x: 0, y: 0, dx: 0, dy: 0, moved: false };

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    function createFBO(w: number, h: number, internalFormat: number, format: number, type: number, param: number) {
        gl!.activeTexture(gl!.TEXTURE0);
        let texture = gl!.createTexture();
        gl!.bindTexture(gl!.TEXTURE_2D, texture);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, param);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, param);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
        gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

        let fbo = gl!.createFramebuffer();
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
        gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
        gl!.viewport(0, 0, w, h);
        gl!.clear(gl!.COLOR_BUFFER_BIT);

        return {
            texture,
            fbo,
            width: w,
            height: h,
            attach(id: number) {
                gl!.activeTexture(gl!.TEXTURE0 + id);
                gl!.bindTexture(gl!.TEXTURE_2D, texture);
                return id;
            }
        };
    }

    function createDoubleFBO(w: number, h: number, internalFormat: number, format: number, type: number, param: number) {
        let fbo1 = createFBO(w, h, internalFormat, format, type, param);
        let fbo2 = createFBO(w, h, internalFormat, format, type, param);
        return {
            width: w,
            height: h,
            texelSizeX: 1.0 / w,
            texelSizeY: 1.0 / h,
            get read() { return fbo1; },
            set read(value) { fbo1 = value; },
            get write() { return fbo2; },
            set write(value) { fbo2 = value; },
            swap() {
                let temp = fbo1;
                fbo1 = fbo2;
                fbo2 = temp;
            }
        };
    }

    const splatProgram = createProgram(vertexShader, splatShader);
    const advectionProgram = createProgram(vertexShader, advectionShader);
    const divergenceProgram = createProgram(vertexShader, divergenceShader);
    const curlProgram = createProgram(vertexShader, curlShader);
    const vorticityProgram = createProgram(vertexShader, vorticityShader);
    const pressureProgram = createProgram(vertexShader, pressureShader);
    const gradienSubtractProgram = createProgram(vertexShader, gradientSubtractShader);
    const displayProgram = createProgram(vertexShader, displayShaderSource);

    if (!splatProgram || !advectionProgram) return;

    let dye: any, velocity: any, divergence: any, curl: any, pressure: any;

    // Support either FLOAT (better) or HALF_FLOAT
    const ext1 = gl!.getExtension('EXT_color_buffer_float');
    const ext2 = gl!.getExtension('OES_texture_float_linear');
    const texType = ext1 ? gl!.FLOAT : gl!.HALF_FLOAT;

    const rgba = gl!.RGBA16F;
    const rg = gl!.RG16F;
    const r = gl!.R16F;

    function initFBOs() {
        const simRes = config.SIM_RESOLUTION;
        const dyeRes = config.DYE_RESOLUTION;

        dye = createDoubleFBO(dyeRes, dyeRes, rgba, gl!.RGBA, texType, gl!.LINEAR);
        velocity = createDoubleFBO(simRes, simRes, rg, gl!.RG, texType, gl!.LINEAR);
        divergence = createFBO(simRes, simRes, r, gl!.RED, texType, gl!.NEAREST);
        curl = createFBO(simRes, simRes, r, gl!.RED, texType, gl!.NEAREST);
        pressure = createDoubleFBO(simRes, simRes, r, gl!.RED, texType, gl!.NEAREST);
    }

    initFBOs();

    const blit = (target: any) => {
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, target == null ? null : target.fbo);
        gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    };

    function update() {
        // 1. Curl & Vorticity
        gl!.useProgram(curlProgram);
        gl!.uniform2f(gl!.getUniformLocation(curlProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(curlProgram!, "uVelocity"), velocity.read.attach(0));
        blit(curl);

        gl!.useProgram(vorticityProgram);
        gl!.uniform2f(gl!.getUniformLocation(vorticityProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(vorticityProgram!, "uVelocity"), velocity.read.attach(0));
        gl!.uniform1i(gl!.getUniformLocation(vorticityProgram!, "uCurl"), curl.attach(1));
        gl!.uniform1f(gl!.getUniformLocation(vorticityProgram!, "curl"), config.CURL);
        gl!.uniform1f(gl!.getUniformLocation(vorticityProgram!, "dt"), 0.016);
        blit(velocity.write);
        velocity.swap();

        // 2. Divergence
        gl!.useProgram(divergenceProgram);
        gl!.uniform2f(gl!.getUniformLocation(divergenceProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(divergenceProgram!, "uVelocity"), velocity.read.attach(0));
        blit(divergence);

        // 3. Pressure
        gl!.useProgram(pressureProgram);
        gl!.uniform2f(gl!.getUniformLocation(pressureProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(pressureProgram!, "uDivergence"), divergence.attach(0));
        gl!.uniform1i(gl!.getUniformLocation(pressureProgram!, "uPressure"), pressure.read.attach(1));

        const pressureLoc = gl!.getUniformLocation(pressureProgram!, "uPressure");
        for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
            gl!.uniform1i(pressureLoc, pressure.read.attach(1));
            blit(pressure.write);
            pressure.swap();
        }

        // 4. Gradient Subtract
        gl!.useProgram(gradienSubtractProgram);
        gl!.uniform2f(gl!.getUniformLocation(gradienSubtractProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(gradienSubtractProgram!, "uPressure"), pressure.read.attach(0));
        gl!.uniform1i(gl!.getUniformLocation(gradienSubtractProgram!, "uVelocity"), velocity.read.attach(1));
        blit(velocity.write);
        velocity.swap();

        // 5. Advection (Velocity)
        gl!.useProgram(advectionProgram);
        gl!.uniform2f(gl!.getUniformLocation(advectionProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(advectionProgram!, "uVelocity"), velocity.read.attach(0));
        gl!.uniform1i(gl!.getUniformLocation(advectionProgram!, "uSource"), velocity.read.attach(0));
        gl!.uniform1f(gl!.getUniformLocation(advectionProgram!, "dt"), 0.016);
        gl!.uniform1f(gl!.getUniformLocation(advectionProgram!, "dissipation"), config.VELOCITY_DISSIPATION);
        blit(velocity.write);
        velocity.swap();

        // 6. Advection (Dye)
        gl!.useProgram(advectionProgram);
        gl!.uniform2f(gl!.getUniformLocation(advectionProgram!, "texelSize"), velocity.texelSizeX, velocity.texelSizeY);
        gl!.uniform1i(gl!.getUniformLocation(advectionProgram!, "uVelocity"), velocity.read.attach(0));
        gl!.uniform1i(gl!.getUniformLocation(advectionProgram!, "uSource"), dye.read.attach(1));
        gl!.uniform1f(gl!.getUniformLocation(advectionProgram!, "dissipation"), config.DENSITY_DISSIPATION);
        blit(dye.write);
        dye.swap();

        // 7. Splat
        if (pointer.moved) {
            gl!.useProgram(splatProgram);
            gl!.uniform1i(gl!.getUniformLocation(splatProgram!, "uTarget"), velocity.read.attach(0));
            gl!.uniform1f(gl!.getUniformLocation(splatProgram!, "aspectRatio"), canvas.width / canvas.height);
            gl!.uniform2f(gl!.getUniformLocation(splatProgram!, "point"), pointer.x / canvas.width, 1.0 - pointer.y / canvas.height);
            // SCALE SPLAT FORCE: 6000 is too high for pure float, assume it meant scaled
            gl!.uniform3f(gl!.getUniformLocation(splatProgram!, "color"), pointer.dx * (config.SPLAT_FORCE * 0.002), pointer.dy * (config.SPLAT_FORCE * 0.002), 0.0);
            gl!.uniform1f(gl!.getUniformLocation(splatProgram!, "radius"), config.SPLAT_RADIUS / 100.0);
            blit(velocity.write);
            velocity.swap();

            gl!.uniform1i(gl!.getUniformLocation(splatProgram!, "uTarget"), dye.read.attach(0));
            // Color Splat
            const r = Math.sin(Date.now() * 0.001) * 0.5 + 0.5;
            const g = Math.sin(Date.now() * 0.001 + 2) * 0.5 + 0.5;
            const b = Math.sin(Date.now() * 0.001 + 4) * 0.5 + 0.5;
            // Brightness boost
            gl!.uniform3f(gl!.getUniformLocation(splatProgram!, "color"), r * 5.0, g * 5.0, b * 5.0);
            blit(dye.write);
            dye.swap();

            pointer.moved = false;
        }

        // Display
        gl!.useProgram(displayProgram);
        gl!.uniform1i(gl!.getUniformLocation(displayProgram!, "uTexture"), dye.read.attach(0));
        blit(null);

        requestAnimationFrame(update);
    }

    // Full screen quad setup
    const vertices = new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]);
    const buffer = gl!.createBuffer();
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
    gl!.bufferData(gl!.ARRAY_BUFFER, vertices, gl!.STATIC_DRAW);
    gl!.vertexAttribPointer(0, 2, gl!.FLOAT, false, 0, 0);
    gl!.enableVertexAttribArray(0);

    // Listeners
    window.addEventListener('mousemove', (e) => {
        pointer.moved = true;
        pointer.dx = (e.clientX - pointer.x) * 5.0;
        pointer.dy = (e.clientY - pointer.y) * 5.0;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initFBOs();
    });

    update();
}

interface SplashCursorProps {
    SIM_RESOLUTION?: number;
    DYE_RESOLUTION?: number;
    DENSITY_DISSIPATION?: number;
    VELOCITY_DISSIPATION?: number;
    PRESSURE?: number;
    PRESSURE_ITERATIONS?: number;
    CURL?: number;
    SPLAT_RADIUS?: number;
    SPLAT_FORCE?: number;
    SHADING?: boolean;
    COLORFUL?: boolean;
    COLOR_UPDATE_SPEED?: number;
    BACK_COLOR?: { r: number; g: number; b: number };
    TRANSPARENT?: boolean;
}

export default function SplashCursor(props: SplashCursorProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (canvasRef.current) {
            splashCursorLogic(canvasRef.current, props);
        }
    }, [props]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-50 mix-blend-screen w-full h-full block"
        />
    );
}
