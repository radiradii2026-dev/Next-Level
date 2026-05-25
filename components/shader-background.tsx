"use client"

import { useEffect, useRef } from "react"

export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext("webgl")
    if (!gl) return

    const vertSrc = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `

    const fragSrc = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;

      float noise(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float smoothNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = noise(i);
        float b = noise(i + vec2(1.0, 0.0));
        float c = noise(i + vec2(0.0, 1.0));
        float d = noise(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 4; i++) {
          v += amp * smoothNoise(p);
          p *= 2.1;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution;
        uv.y = 1.0 - uv.y;

        float t = u_time * 0.12;

        // beam angle & positions
        float angle = 0.55;
        float cosA = cos(angle);
        float sinA = sin(angle);

        vec3 color = vec3(0.0);

        for (int i = 0; i < 6; i++) {
          float fi = float(i);
          float offset = fi * 0.18 - 0.45;
          float speed = 0.04 + fi * 0.012;

          vec2 rotUV = vec2(
            uv.x * cosA - uv.y * sinA,
            uv.x * sinA + uv.y * cosA
          );

          float pos = rotUV.x + offset + sin(t * speed + fi * 1.3) * 0.08;
          float n = fbm(vec2(rotUV.y * 1.5, t * 0.3 + fi));
          float distorted = pos + n * 0.12;

          float beam = exp(-distorted * distorted * 28.0);
          float depth = 0.4 + 0.6 * smoothNoise(vec2(fi * 3.1, t * 0.25));

          // green beam color
          vec3 beamColor = vec3(0.0, 0.85, 0.35) * beam * depth;

          // directional light
          float ambient = 0.15;
          float directional = max(0.0, dot(normalize(vec2(cosA, sinA)), vec2(0.6, 0.8)));
          beamColor *= (ambient + directional * 0.6);

          color += beamColor;
        }

        // vignette
        vec2 vig = uv * 2.0 - 1.0;
        float vignette = 1.0 - dot(vig * 0.5, vig * 0.5);
        color *= vignette;

        // very dark base
        color = clamp(color * 0.55, 0.0, 1.0);

        gl_FragColor = vec4(color, 1.0);
      }
    `

    function compileShader(type: number, src: string) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      return shader
    }

    const vert = compileShader(gl.VERTEX_SHADER, vertSrc)
    const frag = compileShader(gl.FRAGMENT_SHADER, fragSrc)
    const program = gl.createProgram()!
    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)
    gl.useProgram(program)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)

    const pos = gl.getAttribLocation(program, "a_position")
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, "u_time")
    const uRes = gl.getUniformLocation(program, "u_resolution")

    let animId: number
    let start = performance.now()

    function resize() {
      canvas!.width = canvas!.offsetWidth
      canvas!.height = canvas!.offsetHeight
      gl!.viewport(0, 0, canvas!.width, canvas!.height)
    }

    resize()
    window.addEventListener("resize", resize)

    function render() {
      const t = (performance.now() - start) / 1000
      gl!.uniform1f(uTime, t)
      gl!.uniform2f(uRes, canvas!.width, canvas!.height)
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4)
      animId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: -5, opacity: 0.18 }}
    />
  )
}
