// 고정된 원화 위에 3차원 곡선을 따라 움직이는 빛과 2D 입자를 합성한다.
(() => {
  const scene = select('.scene');
  const layer = select('#hero-effects');
  const particles = select('#particles');
  const ctx = particles.getContext('2d');
  const pause = select('#pause-effects');
  const gl = layer.getContext('webgl', { alpha: true, antialias: true });
  const count = 18000;
  const makeFlow = () => {
    const program = gl.createProgram();
    const shader = (type, source) => {
      const part = gl.createShader(type);
      gl.shaderSource(part, source);
      gl.compileShader(part);
      if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(part));
      gl.attachShader(program, part);
    };
    shader(gl.VERTEX_SHADER, `
      attribute float id;
      uniform float time, fire, scale;
      uniform vec2 pointer;
      varying float glow;
      void main(){
        float strand = floor(id / 600.);
        float u = mod(id,600.) / 600.;
        float phase = strand * 2.4;
        float t = u * 6.283185 + time * (.34 + .32*fire) + phase;
        float twist = t*3. + phase + time*.7;
        float z = cos(t)*.28 + .09*cos(twist);
        float width = .05 + .085*sin(phase);
        vec2 p = vec2(.62*sin(2.*t) + .29*sin(t), .72*sin(t));
        p += width * vec2(sin(twist), cos(twist));
        p.x += .05*sin(t*7.+time) + .1;
        p += z*pointer*.28;
        gl_Position = vec4(p, z, 1.-.38*z);
        gl_PointSize = max(1.,scale*(2.1+z*3.));
        glow = pow(1.-u, 2.) * (.58+.42*cos(t*4.+phase));
      }`);
    shader(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform float fire;
      varying float glow;
      void main(){
        float a = 1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
        vec3 tint = mix(vec3(.2,.55,1.),vec3(1.,.52,.12),fire);
        gl_FragColor = vec4(mix(tint,vec3(1.),glow),a*glow*.72);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({length: count}, (_,i) => i), gl.STATIC_DRAW);
    const id = gl.getAttribLocation(program,'id');
    gl.enableVertexAttribArray(id);
    gl.vertexAttribPointer(id,1,gl.FLOAT,false,0,0);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const [clock, mode, size, mouse] = ['time','fire','scale','pointer'].map(key => gl.getUniformLocation(program,key));
    return (t, dark) => {
      gl.viewport(0,0,layer.width,layer.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(clock,t);
      gl.uniform1f(mode,Number(dark));
      gl.uniform1f(size,layer.width/550);
      gl.uniform2f(mouse,x,y);
      gl.drawArrays(gl.POINTS,0,count);
    };
  };

  let flow;
  const setup = () => {
    try { if (gl) flow = makeFlow(); }
    catch (error) { console.warn('Canvas 모드로 실행합니다.',error); }
  };
  setup();
  layer.addEventListener('webglcontextrestored',setup);
  layer.addEventListener('webglcontextlost',event => { event.preventDefault(); flow = null; });

  let x = 0, y = 0, aimX = 0, aimY = 0;
  select('#hero').addEventListener('pointermove', event => {
    aimX = event.clientX / innerWidth - .5;
    aimY = .5 - event.clientY / innerHeight;
  });
  const drops = Array.from({length: 86}, () => ({
    offset: Math.random(), lane: Math.random(), speed: .06 + Math.random()*.14,
    radius: .0015 + Math.random()*.005
  }));
  const draw = t => {
    const dark = root.dataset.theme === 'dark';
    const {width:w,height:h} = particles;
    x += (aimX-x)*.08;
    y += (aimY-y)*.08;
    flow?.(t,dark);
    ctx.clearRect(0,0,w,h);
    drops.forEach(({offset,lane,speed,radius}) => {
      const age = (offset+t*speed)%1;
      const px = w*(lane+.05*Math.sin(t*1.7+age*5+offset*13)+x*radius*14);
      const py = h*((dark ? 1-age : age)+y*radius*8);
      const r = radius*w;
      ctx.globalAlpha = Math.sin(age*Math.PI)*.88;
      ctx.beginPath();
      if (dark) {
        ctx.ellipse(px,py,r*.42,r*1.5,.4,0,Math.PI*2);
        ctx.fillStyle = '#ffbd58';
        ctx.fill();
      } else {
        ctx.arc(px,py,r,0,Math.PI*2);
        ctx.strokeStyle = '#509fdccc';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(px-r*.32,py-r*.32,r*.46,0,Math.PI*2);
        ctx.fillStyle = 'white';
        ctx.fill();
      }
    });
  };

  let paused = reduced.matches, visible = false, frame, last = 0, elapsed = 0;
  const tick = now => {
    if (now-last >= 32) {
      elapsed += Math.min(now-last,60)/1000;
      last = now;
      draw(elapsed);
    }
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    pause.textContent = paused ? '효과 재생' : '효과 일시 정지';
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio,1.5,1200/scene.clientWidth);
    particles.width = layer.width = Math.round(scene.clientWidth*ratio);
    particles.height = layer.height = Math.round(scene.clientHeight*ratio);
    draw(elapsed);
  }).observe(scene);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(scene);
  new MutationObserver(() => draw(elapsed)).observe(root,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change', () => { paused = reduced.matches; sync(); });
  pause.hidden = false;
  pause.addEventListener('click', () => { paused = !paused; sync(); });
  sync();
})();
