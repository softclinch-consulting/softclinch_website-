import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'

export type PaperState = {
  progress: number
  chapter: number
  pointerX: number
  pointerY: number
  still: boolean
  refreshPaper?: () => void
}

const divisions = 10
const stride = divisions + 1
const paperWidth = 4.22
const paperHeight = 5.41
const tone = ['#fff9ee', '#fff8ea', '#fffaf0', '#fff8e9']
const smooth = (n: number) => (n = Math.min(1, Math.max(0,n)), n*n*(3-2*n))

function coords(shape: number, i: number, j: number): [number,number,number] {
  const u = i / divisions
  const v = j / divisions
  const x = u - .5
  const y = .5 - v
  const corners = Math.pow(Math.abs(x)*2,3) * Math.pow(Math.abs(y)*2,2)
  if (shape === 0) return [x*paperWidth, y*paperHeight - .1*x, .24*x*x*4 + .46*corners*(y > 0 ? 1 : x < 0 ? .65 : -.64) + .12*Math.sin(u*5.3)*Math.sin(v*Math.PI)]
  if (shape === 1) return [(x < 0 ? -1 : 1)*Math.pow(Math.abs(x)*2,.92)*2.12, y*5.22 - .28*Math.abs(x), .71*Math.abs(x)*2 + .38*corners - .25*Math.abs(y) + (i===2 || i===8 ? .16 : 0)]
  if (shape === 2) {
    const xs = [-1.73,-2.50,-1.27,-.87,-.43,0,.43,.87,1.27,2.50,1.73]
    const depth = [-.53,.1,.02,.39,.51,.52,.49,.35,-.03,.17,-.56]
    const rim = i <= 2 || i >= 8
    const wing = i===1 || i===9
    const sign = i < 5 ? -1 : 1
    return [xs[i] + (rim ? -.30*sign*Math.pow(Math.abs(y)*2,2) : 0), y * (rim ? wing ? 2.99 : i===0 || i===10 ? 2.08 : 4.48 : 4.88) + (rim ? .28*sign : 0), depth[i] + (j===0 || j===10 ? -.26 : 0) + (wing && j%2===0 ? .14 : 0)]
  }
  if (shape === 3) {
    const tail = j >= 8 && i > 1 && i < 5 ? Math.max(0,1-Math.abs(i-3)/2)*((j-8)*.34) : 0
    const bevel = 1-.16*Math.pow(Math.abs(y)*2,3)
    return [x * 5.45 * bevel - tail*.54, y*3.45 - tail + .07*x, Math.sin(u*Math.PI)*.58 + Math.sin(v*Math.PI)*.28 - corners*.48]
  }
  // Three lobes, with narrow common hinge rows at 3 and 7. No cuts or detached geometry.
  const rows = [
    [-.86,2.31,2.87,-.10],[-.82,1.94,3.92,.27],[-.48,1.17,3.75,.43],
    [.69,.85,1.09,-.45],[.68,.69,3.69,.38],[.84,.31,4.00,.77],[.68,-.42,3.66,.61],
    [-.55,-.61,1.13,-.37],[-.45,-.83,3.61,.27],[-.53,-1.41,3.99,.59],[-.86,-2.03,3.24,.23],
  ]
  const [offset,height,width,z] = rows[j]
  const end = j===0 || j===10
  return [offset+x*width + (j===10 && i===2 ? -.19 : 0), height + .12*x - (end && i===2 ? .22 : 0), z + (Math.sin(u*Math.PI)-.6)*(j===3 || j===7 ? .17 : .47) + .21*x]
}

function blueprint() {
  const poses = Array.from({length: 5}, (_, shape) => {
    const pose = new Float32Array(stride*stride*3)
    for (let j=0;j<stride;j++) for(let i=0;i<stride;i++) pose.set(coords(shape,i,j),(j*stride+i)*3)
    return pose
  })
  const faces: number[] = []
  for (let j=0;j<divisions;j++) for(let i=0;i<divisions;i++) {
    const a = j*stride+i, b=a+1, c=a+stride, d=c+1
    if ((i+j)%2) faces.push(a,c,d,a,d,b)
    else faces.push(a,c,b,b,c,d)
  }
  const geometry = new THREE.BufferGeometry()
  const xyz = new Float32Array(faces.length*3)
  const uv = new Float32Array(faces.length*2)
  const colors = new Float32Array(faces.length*3)
  faces.forEach((key, k) => {
    uv.set([key%stride/divisions, 1-Math.floor(key/stride)/divisions], k*2)
    const shade = .966 + .034 * (.5 + .5*Math.sin(Math.floor(k/3)*79.241))
    colors.set([shade,shade,shade], k*3)
  })
  geometry.setAttribute('position',new THREE.BufferAttribute(xyz,3).setUsage(THREE.DynamicDrawUsage))
  geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2))
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3))
  return { geometry, poses, faces, xyz }
}

function texture(kind: number) {
  const canvas = document.createElement('canvas')
  canvas.width=768;canvas.height=960
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle=tone[kind];ctx.fillRect(0,0,768,960)
  const image=ctx.getImageData(0,0,768,960)
  let seed=13
  for(let i=0;i<image.data.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)|0
    const fiber=((seed>>>24)/255-.57)*11
    image.data[i]+=fiber;image.data[i+1]+=fiber;image.data[i+2]+=fiber
  }
  ctx.putImageData(image,0,0)
  const ink='#32251f', red='#9d3323', light='#756457'
  const print=(value:string,x:number,y:number,size:number,color=ink, serif=false)=>{
    ctx.fillStyle=color;ctx.font=serif ? `italic ${size}px Georgia` : `600 ${size}px Arial`;ctx.fillText(value,x,y)
  }
  const rule=(x:number,y:number,to:number,color='#ab9381')=>{
    ctx.strokeStyle=color;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(to,y);ctx.stroke()
  }
  const badge=(x:number,y:number,s:number)=>{
    ctx.fillStyle='#C64B32';ctx.beginPath();ctx.moveTo(x,y+s*.6);ctx.lineTo(x+s,y);ctx.lineTo(x+s*.72,y+s*.94);ctx.lineTo(x+s*.49,y+s*.59);ctx.closePath();ctx.fill()
  }
  if(kind===0){
    badge(79,82,51)
    print('SOFTCLINCH  /  OUR WORKS',151,114,20)
    rule(79,166,690)
    print('BUSINESS SYSTEMS',79,216,18,red)
    print('08:00 AM · OVERVIEW',485,216,16,light)
    print('BUSINESS',76,343,67)
    print('REQUIREMENTS',76,419,58)
    rule(79,474,690)
    print('Digital solutions',81,557,43,ink,true)
    print('for connected operations',81,615,34,ink,true)
    rule(79,721,690)
    print('ENTERPRISE',80,761,16,light);print('SaaS platforms',204,761,19)
    print('CAPABILITIES',80,800,16,light);print('Custom apps · AI automation',204,800,19)
    rule(79,839,690)
    print('ONE ENQUIRY, FOLDED',80,879,16,red);print('01 / 03',624,879,16,red)
  } else if (kind===1) {
    badge(78,82,48)
    print('SOFTCLINCH  /  PROJECT 01',147,114,19,red)
    rule(79,166,690)
    print('SAP ECC  /  S/4HANA',80,238,27)
    ctx.strokeStyle='#9d8b7b';ctx.lineWidth=2
    ctx.beginPath();ctx.moveTo(95,292);ctx.lineTo(285,292);ctx.lineTo(384,352);ctx.lineTo(480,292);ctx.lineTo(676,292);ctx.stroke()
    ctx.beginPath();ctx.moveTo(384,352);ctx.lineTo(384,429);ctx.lineTo(165,493);ctx.moveTo(384,429);ctx.lineTo(384,493);ctx.moveTo(384,429);ctx.lineTo(612,493);ctx.stroke()
    ;[[95,292],[285,292],[384,352],[480,292],[676,292],[165,493],[384,493],[612,493]].forEach(([x,y],i)=>{
      ctx.fillStyle=i===2||i===3?'#9d3323':'#365c55';ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fill()
    })
    rule(79,548,690)
    print('SYSTEM REMEDIATION',82,599,24,ink,true)
    print('APPLICATION MANAGEMENT',82,652,24,ink,true)
    print('INTEGRATION · MIGRATION',82,705,24,ink,true)
    rule(79,759,690)
    print('PROCESS OPTIMIZATION',82,812,20,red)
    print('SOFTCLINCH  /  SAP',82,875,17,light)
  } else if (kind===2) {
    badge(89,207,52); print('INAIWAZHI  /  WHATSAPP BUSINESS',165,244,22,red)
    rule(88,325,680)
    print('Customer conversations',88,500,45,ink,true)
    print('automated and connected',88,587,38,ink,true)
    print('AI CHATBOT  ·  TEAM INBOX  ·  CRM',90,760,20,light)
  } else {
    print('PROJECT 02  /  INAIWAZHI',117,68,18,red)
    print('01  /  CUSTOMER',117,105,20,red)
    print('New WhatsApp enquiry',117,158,32,ink,true)
    print('02  /  AI CHATBOT',130,449,20,red)
    print('Automated response sent',130,522,30,ink,true)
    print('03  /  TEAM INBOX',128,827,20,red)
    print('Agent follow-up assigned',128,898,31,ink,true)
    rule(117,925,650)
    print('CRM  ·  CAMPAIGNS  ·  ANALYTICS',117,950,15,light)
  }
  const result=new THREE.CanvasTexture(canvas)
  result.colorSpace=THREE.SRGBColorSpace
  result.anisotropy=4
  return result
}

export function PaperFallback({ chapter }: { chapter: number }) {
  return <svg aria-hidden="true" viewBox="0 0 590 615" width="100%" height="100%" style={{display:'block',overflow:'visible'}}>
    <defs>
      <linearGradient id="paper-white" x2="1" y2="1"><stop stopColor="#fffdf5"/><stop offset=".7" stopColor="#fff8e9"/><stop offset="1" stopColor="#debd9f"/></linearGradient>
      <radialGradient id="paper-shadow"><stop stopColor="#643c2b" stopOpacity=".25"/><stop offset="1" stopColor="#643c2b" stopOpacity="0"/></radialGradient>
      <filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".09"/></feComponentTransfer><feComposite operator="in" in2="SourceGraphic"/><feBlend in="SourceGraphic" mode="multiply"/></filter>
    </defs>
    <ellipse cx="315" cy="560" rx="208" ry="44" fill="url(#paper-shadow)"/>
    {chapter===0 && <g transform="translate(107 57) rotate(-10 194 237)">
      <path d="M12 30 373 4 385 441 323 489 28 473Z" fill="#ff5a36"/>
      <path d="M8 23 373 0 371 422 317 479 23 470Z" fill="url(#paper-white)" filter="url(#paper-grain)"/>
      <path d="M317 479 329 427 371 422Z" fill="#e9d3ba"/>
      <path d="m8 23 106-7-96 125ZM23 470l116-57 178 66Z" fill="#8c7859" opacity=".05"/>
      <path d="M53 65 80 49 72 77 65 65Z" fill="#bd422a"/>
      <g fill="#30241c" fontFamily="Arial,sans-serif" fontWeight="700">
        <text x="91" y="68" fontSize="10" letterSpacing="1">SOFTCLINCH / OUR WORKS</text><text x="52" y="125" fontSize="10" fill="#9d3323" letterSpacing="1.2">BUSINESS SYSTEMS</text>
        <text x="50" y="181" fontSize="34">BUSINESS</text><text x="50" y="221" fontSize="31">REQUIREMENTS</text>
        <text x="51" y="372" fontSize="10" fill="#756457">FOCUS</text><text x="105" y="372" fontSize="12">Enterprise technology</text>
        <text x="51" y="400" fontSize="10" fill="#756457">BUILD</text><text x="105" y="400" fontSize="12">Custom apps · AI automation</text>
        <text x="52" y="446" fontSize="9" fill="#9d3323" letterSpacing="1">ONE ENQUIRY, FOLDED</text>
      </g>
      <text x="52" y="283" fill="#30241c" fontFamily="Georgia,serif" fontStyle="italic" fontSize="26">Digital solutions<tspan x="52" dy="32">for connected operations</tspan></text>
      <path d="M52 99H333M52 243H333M52 346H333M52 423H307" stroke="#887463" strokeWidth=".8"/>
    </g>}
    {chapter===1 && <g transform="rotate(-9 295 300)">
      <path d="M201 84 383 72 400 498 210 520Z" fill="#ff5a36"/>
      <path d="M189 106 208 83 373 74 391 478 374 499 205 511Z" fill="url(#paper-white)"/>
      <path d="M205 177 287 158 373 176M207 191 287 172 372 190" stroke="#ae9888" fill="none"/>
      <path d="M295 204V264M295 264 232 307M295 264 358 307M232 307V354M295 307V354M358 307V354" stroke="#968476" strokeWidth="2" fill="none"/>
      <g fill="#9d3323"><circle cx="295" cy="204" r="7"/><circle cx="232" cy="307" r="7"/><circle cx="295" cy="307" r="7"/><circle cx="358" cy="307" r="7"/></g>
      <g fontFamily="Arial" fill="#352620">
        <text x="292" y="139" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#91351e">PROJECT 01 / SAP ENTERPRISE</text>
        <text x="292" y="239" textAnchor="middle" fontSize="17" fontWeight="bold">SAP ECC / S/4HANA</text>
        <text x="292" y="390" textAnchor="middle" fontSize="11">System remediation</text>
        <text x="292" y="414" textAnchor="middle" fontSize="11">Application management</text>
        <text x="292" y="438" textAnchor="middle" fontSize="11">Integration Â· Migration</text>
      </g>
      <path d="M232 450H348" stroke="#ae9888"/>
    </g>}
    {chapter===2 && <g transform="rotate(-7 295 300)">
      <path d="m105 181 353 40-56 95-282 99 270 34-241 17 60-166Z" fill="#ff5a36"/>
      {[[70,110,'CUSTOMER','New WhatsApp enquiry'],[167,241,'AI CHATBOT','Automated response sent'],[75,375,'TEAM INBOX','Agent follow-up assigned']].map(([x,y,label,message]) => <g key={label} transform={`translate(${x} ${y})`}>
        <path d="M25 1 327 11 357 32 340 101 109 106 74 123 72 105 8 100 0 24Z" fill="url(#paper-white)"/>
        <text x="28" y="43" fontFamily="Arial" fontWeight="bold" fontSize="14" fill="#943620">{label}</text>
        <text x="28" y="75" fontFamily="Georgia" fontStyle="italic" fontSize="19" fill="#30241c">{message}</text>
      </g>)}
    </g>}
  </svg>
}

export default function PaperScene({state,onReady,onFailure,onProgress}: {state:RefObject<PaperState>;onReady:()=>void;onFailure:()=>void;onProgress:(value:number)=>void}) {
  const mount = useRef<HTMLDivElement>(null)
  const callbacks=useRef({onReady,onFailure,onProgress})
  callbacks.current={onReady,onFailure,onProgress}
  useEffect(()=>{
    const host=mount.current
    if(!host)return
    let renderer:THREE.WebGLRenderer
    try {
      const canvas=document.createElement('canvas')
      const context=canvas.getContext('webgl2',{alpha:true, antialias:true})
      if(!context) {callbacks.current.onFailure();return}
      renderer=new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'high-performance'})
    } catch {callbacks.current.onFailure();return}
    host.appendChild(renderer.domElement)
    callbacks.current.onProgress(.16)
    renderer.domElement.style.display='block'
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=THREE.PCFShadowMap
    renderer.setClearColor(0x000000,0)
    const scene=new THREE.Scene()
    const cam=new THREE.OrthographicCamera(-6,6,4.5,-4.5,.1,48)
    cam.position.set(0,1.2,19);cam.lookAt(0,0,0)
    const paper=new THREE.Group()
    scene.add(paper)
    let width=innerWidth, height=innerHeight, mobile=width<1024
    const resize=()=>{
      width=host.clientWidth;height=Math.max(1,host.clientHeight);mobile=width<1024
      const span=width/height*9
      cam.left=-span*.5;cam.right=span*.5
      cam.updateProjectionMatrix()
      paper.scale.setScalar(mobile ? Math.min(.71,span/6.35) : Math.min(1.02,span/12.4))
      paper.position.set(mobile ? .02 : span*.213,mobile ? 1.7 : .03,0)
      renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.4 : 1.75))
      renderer.setSize(width,height)
    }
    resize()
    const observer=new ResizeObserver(()=>{resize();state.current.refreshPaper?.()})
    observer.observe(host)
    const light=new THREE.DirectionalLight('#fff3df',2.0)
    light.castShadow=true
    light.shadow.mapSize.set(mobile ? 768 : 1024,mobile ? 768 : 1024)
    Object.assign(light.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:.2,far:29})
    light.shadow.camera.updateProjectionMatrix()
    light.shadow.normalBias=.027
    light.shadow.bias=-.00018
    light.shadow.radius=4
    light.position.set(-4,7,6)
    scene.add(light,new THREE.HemisphereLight('#fffafa','#d2a789',1.7))
    const planeGeometry=new THREE.PlaneGeometry(200,200)
    const shadow=new THREE.ShadowMaterial({color:'#5a382e',opacity:.20,depthWrite:false})
    const floor=new THREE.Mesh(planeGeometry,shadow)
    floor.rotation.x=-Math.PI/2;floor.position.y=-3.24;floor.receiveShadow=true
    scene.add(floor)
    const maps=Array.from({length:4},(_,i)=>texture(i))
    callbacks.current.onProgress(.72)
    const weights={value:new THREE.Vector4(1,0,0,0)}
    const {geometry,poses,faces,xyz}=blueprint()
    const material=new THREE.MeshStandardMaterial({map:maps[0],side:THREE.DoubleSide,roughness:1,metalness:0,flatShading:true,vertexColors:true})
    material.onBeforeCompile=shader=>{
      shader.uniforms.paperWeights=weights
      shader.uniforms.sapMap={value:maps[1]}
      shader.uniforms.chatMap={value:maps[2]}
      shader.uniforms.threadMap={value:maps[3]}
      shader.fragmentShader=`
        uniform vec4 paperWeights;
        uniform sampler2D sapMap;
        uniform sampler2D chatMap;
        uniform sampler2D threadMap;
        ${shader.fragmentShader}
      `.replace('#include <map_fragment>',`
        if (gl_FrontFacing) {
          vec4 printInk = texture2D(map,vMapUv)*paperWeights.x
            + texture2D(sapMap,vMapUv)*paperWeights.y
            + texture2D(chatMap,vMapUv)*paperWeights.z
            + texture2D(threadMap,vMapUv)*paperWeights.w;
          diffuseColor *= printInk;
        } else {
          diffuseColor.rgb *= vec3(1.0, .353, .212);
        }
      `)
    }
    const sheet=new THREE.Mesh(geometry,material)
    sheet.castShadow=true
    sheet.receiveShadow=true
    sheet.frustumCulled=false
    paper.add(sheet)
    const scratch=new Float32Array(poses[0].length)
    const now=performance.now()
    let frame=0, shown=false, stopped=false, visible=true, px=0, py=0
    const loss=(event:Event)=>{event.preventDefault();stopped=true;cancelAnimationFrame(frame);callbacks.current.onFailure()}
    renderer.domElement.addEventListener('webglcontextlost',loss)
    function draw(ms:number){
      frame=0
      if(stopped)return
      const {progress:p,chapter,still,pointerX,pointerY}=state.current
      const t=(ms-now)/1000
      let a=0,b=0,m=0
      if(still) a=b=[0,2,4][chapter]
      else if(p<.135){a=0;b=1;m=p/.135}
      else if(p<.33){a=1;b=2;m=(p-.135)/.195}
      else if(p<.49){a=b=2}
      else if(p<.62){a=2;b=3;m=(p-.49)/.13}
      else if(p<.77){a=3;b=4;m=(p-.62)/.15}
      else a=b=4
      px=still?0:px+(pointerX-px)*.045
      py=still?0:py+(pointerY-py)*.045
      for(let j=0;j<stride;j++) for(let i=0;i<stride;i++){
        const k=(j*stride+i)*3
        const edge=Math.abs(i-5)/5
        const timeDelay=a<2 ? .31*(1-edge)+.12*j/10 : .27*Math.abs(j-5)/5+.11*i/10
        const leg=smooth((m-timeDelay)/(1-timeDelay))
        const hinge=Math.sin(Math.PI*leg)
        scratch[k]=THREE.MathUtils.lerp(poses[a][k],poses[b][k],leg)
        scratch[k+1]=THREE.MathUtils.lerp(poses[a][k+1],poses[b][k+1],leg)+hinge*.16*Math.sin(i*.79+j*.47)
        scratch[k+2]=THREE.MathUtils.lerp(poses[a][k+2],poses[b][k+2],leg)
          + hinge*(a===0 ? .47 : .88)*Math.cos((a<2?i:j)*.89)
          + .29*edge*edge*px*Math.sign(i-5)+.27*Math.pow(j/10-.5,2)*py
      }
      for(let i=0;i<faces.length;i++){
        const source=faces[i]*3,target=i*3
        xyz[target]=scratch[source];xyz[target+1]=scratch[source+1];xyz[target+2]=scratch[source+2]
      }
      geometry.attributes.position.needsUpdate=true
      geometry.computeVertexNormals()
      const inks=[0,0,1,2,3]
      const w=[0,0,0,0]
      const printBlend=smooth((m-.33)/.56)
      w[inks[a]]+=1-printBlend;w[inks[b]]+=printBlend
      weights.value.set(w[0],w[1],w[2],w[3])
      const travel=still?[0,.33,.77][chapter]:p
      paper.rotation.set(.13 + .21*py + .17*Math.sin(travel*12), -.23 + px*.17 + .51*Math.sin(travel*5.7), -.19 + .27*Math.sin(travel*6.4) + (still?0:.018*Math.sin(t*.9)))
      const span=width/height*9
      paper.position.y=(mobile ? 1.68 : .11)+.29*Math.sin(travel*10)+(still?0:.075*Math.sin(t*1.25))
      paper.position.x=(mobile ? .04 : span*.218) + (mobile ? .10 : .27)*Math.sin(travel*13)
      light.position.set(-3.9+travel*7,7-travel*2,5+travel*2)
      floor.position.y=mobile ? -.59 : -3.28
      try {
        renderer.render(scene,cam)
        if(!shown){shown=true;callbacks.current.onProgress(1);callbacks.current.onReady()}
      } catch {
        stopped=true
        callbacks.current.onFailure()
        return
      }
      if(!state.current.still && visible && !document.hidden)frame=requestAnimationFrame(draw)
    }
    const refresh=()=>{
      if(stopped)return
      if(!visible || document.hidden){
        cancelAnimationFrame(frame)
        frame=0
      } else if(state.current.still){
        cancelAnimationFrame(frame)
        frame=0
        draw(performance.now())
      } else if(!frame) frame=requestAnimationFrame(draw)
    }
    const visibility=()=>refresh()
    const viewport=typeof IntersectionObserver==='undefined' ? undefined : new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting
      if(visible)refresh()
      else {cancelAnimationFrame(frame);frame=0}
    })
    viewport?.observe(host)
    document.addEventListener('visibilitychange',visibility)
    state.current.refreshPaper=refresh
    draw(now)
    return ()=>{
      stopped=true
      cancelAnimationFrame(frame)
      delete state.current.refreshPaper
      viewport?.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange',visibility)
      renderer.domElement.removeEventListener('webglcontextlost',loss)
      renderer.domElement.remove()
      renderer.dispose()
      light.shadow.dispose()
      geometry.dispose();material.dispose();planeGeometry.dispose();shadow.dispose()
      maps.forEach(map=>map.dispose())
    }
  },[state])
  return <div ref={mount} aria-hidden="true" className="pointer-events-none absolute inset-0"/>
}
