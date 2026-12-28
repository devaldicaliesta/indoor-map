export interface GpuReport {
  frames: number;
  pixel: number[];
  message: string;
}

export function drawTriangle(withBlock: boolean) {
  const finish = (gpu: GpuReport) => {
    Object.assign(window, { hasilGpu: gpu });
    fetch('/__uji/lapor', {
      method: 'POST',
      body: JSON.stringify({ name: 'selesai', errors: [], gpu }),
    });
  };
  const gl = document
    .querySelector('canvas')
    ?.getContext('webgl2', { antialias: false, depth: true, stencil: true });
  const program = gl?.createProgram();
  if (!gl || !program) {
    finish({ frames: 0, pixel: [], message: 'tanpa WebGL2' });
    return;
  }
  const uniforms = withBlock
    ? 'layout(std140) uniform Frame { mat4 matrix; vec4 color; };'
    : 'uniform mat4 matrix; uniform vec4 color;';
  const sources = [
    [
      gl.VERTEX_SHADER,
      `#version 300 es
      in vec2 at; out vec4 tint; ${uniforms}
      void main() { gl_Position = matrix * vec4(at, 0, 1); tint = color; }`,
    ],
    [
      gl.FRAGMENT_SHADER,
      `#version 300 es
      precision highp float; in vec4 tint; out vec4 result;
      void main() { result = tint; }`,
    ],
  ] as const;
  for (const [type, source] of sources) {
    const shader = gl.createShader(type);
    if (!shader) continue;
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
  const matrix = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const color = [0, 0, 1, 1];
  if (withBlock) {
    gl.uniformBlockBinding(program, gl.getUniformBlockIndex(program, 'Frame'), 0);
    gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, gl.createBuffer());
    gl.bufferData(gl.UNIFORM_BUFFER, new Float32Array([...matrix, ...color]), gl.DYNAMIC_DRAW);
  } else {
    gl.uniformMatrix4fv(gl.getUniformLocation(program, 'matrix'), false, matrix);
    gl.uniform4fv(gl.getUniformLocation(program, 'color'), color);
  }
  let frames = 0;
  const draw = () => {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frames++;
    Object.assign(window, { bingkaiGpu: frames });
    if (frames < 60) {
      requestAnimationFrame(draw);
      return;
    }
    const pixel = new Uint8Array(4);
    gl.readPixels(10, 10, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    const message = `galat ${gl.getError()} ${gl.getProgramInfoLog(program) ?? ''}`.trim();
    finish({ frames, pixel: [...pixel], message });
  };
  requestAnimationFrame(draw);
}

export const gpuPage = (withBlock: boolean) =>
  `<!doctype html><meta name="viewport" content="width=device-width"><h1>WebGL2 ${withBlock ? 'dengan' : 'tanpa'} uniform buffer</h1><canvas width="300" height="300"></canvas><script>(${drawTriangle.toString()})(${withBlock});</script>`;
