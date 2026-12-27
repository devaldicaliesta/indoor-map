export function drawTriangles() {
  const canvas = document.querySelector('canvas');
  const gl = canvas?.getContext('webgl2', { antialias: false, depth: true, stencil: true });
  const report = (data: object) =>
    fetch('/lapor', {
      method: 'POST',
      body: JSON.stringify({ agent: navigator.userAgent, ...data }),
    });
  if (!gl) {
    report({ frames: 0 });
    return;
  }
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, 'attribute vec2 at; void main() { gl_Position = vec4(at, 0, 1); }'],
    [gl.FRAGMENT_SHADER, 'void main() { gl_FragColor = vec4(0, 0, 1, 1); }'],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  let frames = 0;
  const draw = () => {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frames++;
    if (frames < 120) {
      requestAnimationFrame(draw);
      return;
    }
    const pixel = new Uint8Array(4);
    gl.readPixels(10, 10, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    report({ frames, pixel: [...pixel], renderer: gl.getParameter(gl.RENDERER) });
  };
  requestAnimationFrame(draw);
}

export const WEBGL_PAGE = `<!doctype html><meta name="viewport" content="width=device-width"><h1>WebGL2</h1><canvas width="300" height="300"></canvas><script>(${drawTriangles.toString()})();</script>`;
