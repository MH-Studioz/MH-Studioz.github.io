import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { GhostSample } from '../account/records';
import type { CarConfig } from '../garage/carConfig';
import type { PartyCarFrame } from '../net/party';
import type { RacingLineMode } from '../physics/settings';
import { gridSlotPose, type RaceCar } from '../physics/vehicle';
import { sampleAtU } from '../tracks/trackMath';
import type { TrackData } from '../tracks/types';
import { CameraRig, type CameraMode } from './cameraRig';
import { CarVisual } from './carVisual';
import { buildEnvironment } from './environment';
import { FlameSystem } from './fire';
import { SmokeSystem } from './smoke';
import { SparkSystem } from './sparks';
import { buildRacingLineMesh, buildTrackGroup } from './trackMesh';

/**
 * Speed-driven radial motion blur: taps run from the vanishing point out
 * toward the screen edge, so the road streaks past at 300 km/h while the
 * centre stays readable. Strength is zero at low speed.
 */
const SpeedBlurShader = {
  name: 'SpeedBlurShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uCenter: { value: new THREE.Vector2(0.5, 0.5) },
    uStrength: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uCenter;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - uCenter;
      if (uStrength < 0.0005) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      float reach = 0.28 + min(0.72, length(dir) * 0.85);
      vec2 stepv = dir * uStrength * reach;
      vec4 sum = texture2D(tDiffuse, vUv) * 0.2;
      float total = 0.2;
      for (int i = 1; i < 7; i++) {
        float t = float(i) / 6.0 - 0.5;
        float w = 1.0 - abs(t) * 0.75;
        sum += texture2D(tDiffuse, vUv + stepv * t) * w;
        total += w;
      }
      gl_FragColor = sum / total;
    }
  `,
};

/**
 * Final lens pass: a warm solar glare with faint ghosts, a soft vignette, fine
 * film grain and a little chromatic aberration toward the frame edges.
 */
const LensShader = {
  name: 'LensShader',
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uTime: { value: 0 },
    uSun: { value: new THREE.Vector2(0.5, 0.5) },
    uSunVisible: { value: 0 },
    uAspect: { value: 1 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uSun;
    uniform float uSunVisible;
    uniform float uAspect;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    void main() {
      vec2 c = vUv - 0.5;
      vec2 ca = c * dot(c, c) * 0.0045;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - ca).b;

      if (uSunVisible > 0.001) {
        vec2 sd = (vUv - uSun) * vec2(uAspect, 1.0);
        float dist = length(sd);
        float core = exp(-dist * dist * 1500.0);
        float halo = exp(-dist * 22.0) * 0.22;
        float streak = exp(-abs(sd.y) * 140.0) * exp(-abs(sd.x) * 4.2) * 0.32;
        vec3 warm = vec3(1.0, 0.84, 0.58);
        vec3 flare = warm * (core * 1.35 + halo + streak);
        vec2 axis = vec2(0.5) - uSun;
        for (int i = 1; i <= 4; i++) {
          float fi = float(i);
          vec2 gp = uSun + axis * (1.2 + fi * 0.38);
          vec2 gd = (vUv - gp) * vec2(uAspect, 1.0);
          float gr = 0.024 + fi * 0.011;
          float ring = 1.0 - smoothstep(gr * 0.5, gr, length(gd));
          vec3 tint = i == 1 ? vec3(1.0, 0.55, 0.3) : i == 2 ? vec3(0.45, 0.8, 1.0) : i == 3 ? vec3(0.9, 0.65, 1.0) : vec3(1.0, 0.85, 0.55);
          flare += tint * ring * ring * 0.05 / (0.8 + fi * 0.3);
        }
        col += flare * uSunVisible;
      }

      float vig = 1.0 - smoothstep(0.34, 0.86, length(c * vec2(1.12, 1.0)));
      col *= mix(0.72, 1.0, vig);
      float grain = (hash(vUv * vec2(1280.0, 720.0) + floor(uTime * 24.0)) - 0.5) * 0.02;
      col += grain * (0.2 + 0.8 * clamp(dot(col, vec3(0.3333)), 0.0, 1.0));
      gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
    }
  `,
};

interface GhostFrame {
  pos: THREE.Vector3;
  heading: number;
  index: number;
}

/** Body axes in the car's own frame: X right, Z forward. */
const BODY_X = new THREE.Vector3(1, 0, 0);
const BODY_Z = new THREE.Vector3(0, 0, 1);

export class RaceRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly rig: CameraRig;
  readonly track: TrackData;
  readonly visuals: CarVisual[] = [];
  private readonly remoteVisuals = new Map<string, CarVisual>();
  private readonly remoteBuffers = new Map<string, Array<{ frame: PartyCarFrame; time: number }>>();
  readonly trackGroup: THREE.Group;
  private rain: THREE.LineSegments | null = null;
  private wetWeather = false;
  private asphalt: THREE.MeshStandardMaterial | null = null;
  private dryLine: THREE.Mesh | null = null;
  private racingLine: THREE.Object3D | null = null;
  private racingLineMode: RacingLineMode = 'corners';
  private ghost: CarVisual | null = null;
  private ghostFrames: GhostFrame[] = [];
  private ghostRecording: GhostFrame[] = [];
  /** Separate clocks for recording the current lap and replaying the ghost lap. */
  private ghostRecordClock = 0;
  private ghostPlayClock = 0;
  private ghostLapTime = Number.POSITIVE_INFINITY;
  private disposed = false;
  private frameTime = 0;
  private frameSamples = 0;
  private qualityTimer = 0;
  private qualityLow = false;
  private qualityWarmup = 3.5;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly blurPass: ShaderPass;
  private readonly lensPass: ShaderPass;
  private readonly smoke: SmokeSystem;
  private readonly sparks = new SparkSystem();
  private readonly flames: FlameSystem;
  private crowdUniforms: { uTime: { value: number }; uExcite: { value: number } } | null = null;
  private crowdCenters: THREE.Vector3[] = [];
  private crowdArms: THREE.InstancedMesh[] = [];
  private crowdExcite = 0.35;
  private windFlags: THREE.MeshStandardMaterial[] = [];
  private windTime = 0;
  private lensTime = 0;
  private sunPosition: THREE.Vector3 | null = null;
  private readonly coarsePointer: boolean;
  private skyMaterial: THREE.ShaderMaterial | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    track: TrackData,
    playerConfig: CarConfig,
    aiConfigs: CarConfig[],
    weather: 'dry' | 'wet' = 'dry',
  ) {
    this.track = track;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    // Phones pay for fill rate twice over (dpr 3 screens, no discrete GPU), and a
    // racing frame is judged on input latency, not on a retina-sharp HUD.
    const coarsePointer = globalThis.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.coarsePointer = coarsePointer;
    this.flames = new FlameSystem(coarsePointer);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarsePointer ? 1 : 1.35));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = track.night ? 1.2 : 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    // A tiny procedural sky/ground probe gives painted bodywork proper
    // reflections without another copy of three.js or a large HDR download.
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envCanvas = document.createElement('canvas');
    envCanvas.width = 256;
    envCanvas.height = 128;
    const envCtx = envCanvas.getContext('2d');
    if (envCtx) {
      const grad = envCtx.createLinearGradient(0, 0, 0, 128);
      grad.addColorStop(0, track.night ? '#07101f' : '#6d9bc5');
      grad.addColorStop(0.45, track.night ? '#16243a' : '#d7e2ea');
      grad.addColorStop(0.56, track.night ? '#2b2118' : '#8b8a80');
      grad.addColorStop(1, track.night ? '#050607' : '#3a3d35');
      envCtx.fillStyle = grad;
      envCtx.fillRect(0, 0, 256, 128);
    }
    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    this.scene.environment = pmrem.fromEquirectangular(envTex).texture;
    this.scene.environmentIntensity = 0.5;
    envTex.dispose();
    pmrem.dispose();

    this.wetWeather = weather === 'wet';
    this.smoke = new SmokeSystem(this.wetWeather);
    const environment = buildEnvironment(track, weather === 'wet', coarsePointer);
    const envData = environment.userData as {
      rain?: THREE.LineSegments;
      sunPosition?: THREE.Vector3;
      skyMaterial?: THREE.ShaderMaterial;
      crowdUniforms?: { uTime: { value: number }; uExcite: { value: number } };
      crowdCenters?: THREE.Vector3[];
      crowdArms?: THREE.InstancedMesh[] | null;
    };
    this.rain = envData.rain ?? null;
    this.sunPosition = envData.sunPosition ?? null;
    this.skyMaterial = envData.skyMaterial ?? null;
    this.crowdUniforms = envData.crowdUniforms ?? null;
    this.crowdCenters = envData.crowdCenters ?? [];
    this.crowdArms = envData.crowdArms ?? [];
    this.applySkyQuality();
    const fog = (environment.userData as { fog?: THREE.Fog }).fog;
    if (fog) this.scene.fog = fog;
    this.scene.background = new THREE.Color(track.night ? '#04060c' : '#a9c6da');
    this.scene.add(environment);

    this.trackGroup = buildTrackGroup(track, weather === 'wet');
    const trackData = this.trackGroup.userData as {
      asphalt?: THREE.MeshStandardMaterial;
      dryLine?: THREE.Mesh;
    };
    this.asphalt = trackData.asphalt ?? null;
    this.dryLine = trackData.dryLine ?? null;
    this.windFlags = (this.trackGroup.userData as { windFlags?: THREE.MeshStandardMaterial[] }).windFlags ?? [];
    this.scene.add(this.trackGroup);
    this.scene.add(this.sparks.object);
    this.scene.add(this.smoke.object);
    this.scene.add(this.flames.object);

    this.rig = new CameraRig(window.innerWidth / Math.max(1, window.innerHeight));

    // Player car first, then the AI field. AI cars use the low-detail forge
    // body, because a full grid of full-detail cars is the biggest frame cost.
    this.visuals.push(new CarVisual(playerConfig));
    for (const config of aiConfigs) this.visuals.push(new CarVisual(config, true));
    this.visuals.forEach((visual, i) => {
      visual.group.userData.index = i;
      if (i > 0) {
        visual.group.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = false;
        });
      }
      this.scene.add(visual.group);
    });

    this.racingLineMode = 'corners';
    this.refreshRacingLine();

    // Post-processing chain: scene -> speed blur -> tone mapping and sRGB.
    // MSAA lives on the composer target so the antialiased edges survive the pass.
    const composerTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: coarsePointer ? 0 : 4,
    });
    this.composer = new EffectComposer(this.renderer, composerTarget);
    this.composer.addPass(new RenderPass(this.scene, this.rig.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(1, 1),
      coarsePointer ? 0.24 : 0.36,
      0.55,
      0.86,
    );
    this.composer.addPass(this.bloomPass);
    this.blurPass = new ShaderPass(SpeedBlurShader);
    this.composer.addPass(this.blurPass);
    this.lensPass = new ShaderPass(LensShader);
    this.composer.addPass(this.lensPass);
    this.composer.addPass(new OutputPass());

    // Size the drawing buffer now: without this the canvas rendered at three.js's
    // default 300x150 and was upscaled to the window, which is why the picture
    // stayed soft until a resize event (full screen and back) fixed it.
    this.resize();
  }

  setRacingLine(mode: RacingLineMode): void {
    this.racingLineMode = mode;
    this.refreshRacingLine();
  }

  /**
   * Rain conditions over the session: `wetness` is the standing water on the
   * track and `dryLine` how much the racing line has dried. The asphalt gets
   * lighter and rougher, the dry ribbon fades in and the rain eases off.
   */
  setTrackConditions(wetness: number, dryLine: number): void {
    if (!this.wetWeather) return;
    const wet = Math.max(0, Math.min(1, wetness));
    const dry = Math.max(0, Math.min(1, dryLine));
    if (this.asphalt) {
      const dryColor = new THREE.Color(this.track.night ? '#8d9096' : '#ffffff');
      const wetColor = new THREE.Color('#8b9198');
      this.asphalt.color.copy(dryColor).lerp(wetColor, wet);
      this.asphalt.roughness = 0.93 + (0.58 - 0.93) * wet;
      this.asphalt.needsUpdate = true;
    }
    if (this.dryLine) {
      const material = this.dryLine.material as THREE.MeshStandardMaterial;
      material.opacity = dry * (0.35 + wet * 0.25);
      this.dryLine.visible = dry > 0.02;
    }
    if (this.rain) {
      const material = this.rain.material as THREE.LineBasicMaterial;
      material.opacity = 0.42 * (0.12 + 0.88 * wet);
      this.rain.visible = wet > 0.1;
    }
  }

  /** Drive the five physical lamps under the start gantry from the race clock. */
  setStartLights(count: number, release = false): void {
    if (!this.trackGroup) return;
    for (let i = 0; i < 5; i++) {
      const light = this.trackGroup.getObjectByName(`start-light-${i}`) as THREE.Mesh | undefined;
      const material = light?.material;
      if (!material || Array.isArray(material) || !(material instanceof THREE.MeshStandardMaterial)) continue;
      const on = !release && i < count;
      material.emissiveIntensity = on ? 3.4 : 0;
      material.color.set(on ? '#3a0505' : '#1a0505');
    }
  }

  private refreshRacingLine(): void {
    if (this.racingLine) {
      this.scene.remove(this.racingLine);
      this.racingLine = null;
    }
    const line = buildRacingLineMesh(this.track, this.racingLineMode);
    if (line) {
      this.scene.add(line);
      this.racingLine = line;
    }
  }

  syncCar(index: number, car: RaceCar, dt: number): void {
    const visual = this.visuals[index];
    if (!visual) return;
    const sample = car.sample;
    visual.group.position.copy(car.pos);
    const basis = new THREE.Matrix4().makeBasis(sample.right, sample.up, sample.tangent);
    const qTrack = new THREE.Quaternion().setFromRotationMatrix(basis);
    const trackHeading = Math.atan2(sample.tangent.x, sample.tangent.z);
    const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), car.heading - trackHeading);
    // Body attitude on top of the track alignment: the shell dives under
    // braking, squats on the throttle and rolls onto its outside tyres.
    const pitch = new THREE.Quaternion().setFromAxisAngle(BODY_X, car.bodyPitch);
    const roll = new THREE.Quaternion().setFromAxisAngle(BODY_Z, car.bodyRoll);
    visual.group.quaternion.copy(qTrack).multiply(yaw).multiply(pitch).multiply(roll);
    visual.update(dt, {
      speed: car.speed,
      steer: car.steerAngle,
      drs: car.drsOpen,
      brake: car.brake,
      pitch: car.bodyPitch,
      roll: car.bodyRoll,
      damage: car.damage,
      compound: car.getCompound(),
    });
  }

  update(dt: number, cars: RaceCar[], playerIndex = 0): void {
    for (let i = 0; i < cars.length && i < this.visuals.length; i++) {
      this.syncCar(i, cars[i], dt);
    }
    this.sparks.update(dt, cars, playerIndex);
    this.smoke.update(dt, cars, playerIndex);
    this.flames.update(dt, cars, playerIndex, this.visuals, this.rig.camera, this.sparks, this.smoke);
    this.lensTime += dt;
    this.windTime += dt;
    if (this.skyMaterial) this.skyMaterial.uniforms.uTime.value = this.windTime;
    for (const material of this.windFlags) {
      const shader = material.userData.shader as { uniforms?: { uTime?: { value: number } } } | undefined;
      if (shader?.uniforms?.uTime) shader.uniforms.uTime.value = this.windTime;
    }
    const player = cars[playerIndex];
    const playerKmh = player ? Math.abs(player.speedKmh) : 0;
    if (this.crowdUniforms) {
      this.crowdUniforms.uTime.value = this.windTime;
      let nearest = Infinity;
      if (player) {
        for (const center of this.crowdCenters) {
          nearest = Math.min(nearest, Math.hypot(player.pos.x - center.x, player.pos.z - center.z));
        }
      }
      const proximity = nearest === Infinity ? 0.4 : 1 - THREE.MathUtils.smoothstep(nearest, 18, 95);
      const target = Math.min(1, Math.max(0.32, proximity) + Math.min(0.22, playerKmh / 1300));
      this.crowdExcite += (target - this.crowdExcite) * Math.min(1, dt * 2.2);
      this.crowdUniforms.uExcite.value = this.crowdExcite;
    }
    this.blurPass.uniforms.uStrength.value = THREE.MathUtils.smoothstep(playerKmh, 65, 300) * 0.044;
    if (player) {
      // At 40 km/h a 42 m look-ahead points most of the way around a hairpin
      // and shoves the car to the edge of the frame. Shorten it with speed.
      const lookAhead = 14 + Math.abs(player.speed) * 0.35;
      const ahead = sampleAtU(this.track, player.u + lookAhead / this.track.length).pos;
      this.rig.update(
        dt,
        player.pos,
        player.heading,
        player.speed,
        this.clearanceBehind(player, cars, playerIndex),
        player.config.carClass === 'truck',
        player.steerAngle,
        player.yawRate,
        player.onKerb,
        ahead,
      );
      this.rig.addShake(player.impactPulse * 0.5);
      if (this.rain) {
        // Keep the rain volume around the car and let it fall.
        this.rain.position.x = player.pos.x;
        this.rain.position.z = player.pos.z;
        this.rain.position.y = -((performance.now() * 0.018) % 55);
      }
    }
    this.adaptQuality(dt);
    this.render();
  }

  /** A lightweight visual for another party member. Its pose comes from the network. */
  addRemoteCar(id: string, config: CarConfig, slot = -1): void {
    if (this.remoteVisuals.has(id)) return;
    this.remoteBuffers.delete(id);
    const visual = new CarVisual(config, true);
    visual.group.userData.remoteId = id;
    visual.group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = false;
    });
    // Sit the guest in their own grid box before the first network frame lands:
    // an unplaced visual used to appear on the host's pole box.
    if (slot >= 0) {
      const pose = gridSlotPose(this.track, slot);
      const sample = sampleAtU(this.track, pose.u);
      visual.group.position.copy(pose.pos);
      visual.group.quaternion.setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(sample.right, sample.up, sample.tangent),
      );
    }
    this.scene.add(visual.group);
    this.remoteVisuals.set(id, visual);
  }

  /** Distance to the closest car directly behind, or Infinity. */
  private clearanceBehind(player: RaceCar, cars: RaceCar[], playerIndex: number): number {
    const fx = Math.sin(player.heading);
    const fz = Math.cos(player.heading);
    const rx = Math.cos(player.heading);
    const rz = -Math.sin(player.heading);
    let best = Number.POSITIVE_INFINITY;
    const check = (x: number, z: number): void => {
      const dx = x - player.pos.x;
      const dz = z - player.pos.z;
      const behind = -(dx * fx + dz * fz);
      if (behind < 1.5 || behind > 11) return;
      if (Math.abs(dx * rx + dz * rz) > 2.9) return;
      best = Math.min(best, behind);
    };
    for (let i = 0; i < cars.length; i++) if (i !== playerIndex) check(cars[i].pos.x, cars[i].pos.z);
    for (const visual of this.remoteVisuals.values()) check(visual.group.position.x, visual.group.position.z);
    return best;
  }

  /**
   * Remote cars arrive at 10 Hz, so drawing each pose as it lands made them
   * jump 5-10 m at a time. Keep a short buffer and draw the pose from about a
   * tenth of a second ago, blended between the two frames around that time.
   */
  /** Store a network pose for a remote car. Drawing happens in updateRemoteCars. */
  receiveRemoteCar(id: string, frame: PartyCarFrame): void {
    if (!this.remoteVisuals.has(id)) return;
    const now = performance.now() / 1000;
    let buffer = this.remoteBuffers.get(id);
    if (!buffer) {
      buffer = [];
      this.remoteBuffers.set(id, buffer);
    }
    const last = buffer[buffer.length - 1];
    // A teleport or a fresh stream starts a new buffer instead of streaking
    // the car across the circuit.
    const jump = last ? Math.hypot(frame.pos[0] - last.frame.pos[0], frame.pos[2] - last.frame.pos[2]) : 0;
    if (!last || jump > 35) {
      buffer.length = 0;
    }
    buffer.push({ frame, time: now });
    while (buffer.length > 2 && now - buffer[0].time > 1.2) buffer.shift();
  }

  /** Draw every remote car at its delayed, interpolated pose. */
  updateRemoteCars(dt: number): void {
    const now = performance.now() / 1000;
    for (const [id, visual] of this.remoteVisuals) this.drawRemote(id, visual, now, dt);
  }

  /** Draw a remote car at the delayed, interpolated pose from its buffer. */
  private drawRemote(id: string, visual: CarVisual, now: number, dt: number): void {
    const buffer = this.remoteBuffers.get(id);
    if (!buffer || buffer.length === 0) return;
    const delay = 0.12;
    const target = now - delay;
    let a = buffer[0];
    let b = buffer[0];
    if (target >= buffer[buffer.length - 1].time) {
      a = buffer.length > 1 ? buffer[buffer.length - 2] : buffer[0];
      b = buffer[buffer.length - 1];
    } else if (target <= buffer[0].time) {
      a = buffer[0];
      b = buffer[0];
    } else {
      for (let i = 0; i < buffer.length - 1; i++) {
        if (buffer[i].time <= target && buffer[i + 1].time >= target) {
          a = buffer[i];
          b = buffer[i + 1];
          break;
        }
      }
    }
    const span = b.time - a.time;
    let t = span > 1e-4 ? (target - a.time) / span : 1;
    // Extrapolate at most two frame intervals past the newest pose so a short
    // packet gap glides instead of freezing, then stop.
    t = Math.max(0, Math.min(2, t));
    const fa = a.frame;
    const fb = b.frame;
    const x = fa.pos[0] + (fb.pos[0] - fa.pos[0]) * t;
    const y = fa.pos[1] + (fb.pos[1] - fa.pos[1]) * t;
    const z = fa.pos[2] + (fb.pos[2] - fa.pos[2]) * t;
    let dh = fb.heading - fa.heading;
    while (dh > Math.PI) dh -= Math.PI * 2;
    while (dh < -Math.PI) dh += Math.PI * 2;
    const heading = fa.heading + dh * t;
    const speed = fa.speed + (fb.speed - fa.speed) * t;
    const steer = (fa.steer ?? 0) + ((fb.steer ?? 0) - (fa.steer ?? 0)) * t;
    const brake = (fa.brake ?? 0) + ((fb.brake ?? 0) - (fa.brake ?? 0)) * t;
    const index = Math.round(fa.index + (fb.index - fa.index) * Math.min(1, Math.max(0, t)));
    const sample = this.track.samples[Math.max(0, Math.min(this.track.samples.length - 1, index))];
    visual.group.position.set(x, y, z);
    const basis = new THREE.Matrix4().makeBasis(sample.right, sample.up, sample.tangent);
    const qTrack = new THREE.Quaternion().setFromRotationMatrix(basis);
    const trackHeading = Math.atan2(sample.tangent.x, sample.tangent.z);
    const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading - trackHeading);
    visual.group.quaternion.copy(qTrack).multiply(yaw);
    visual.update(dt, { speed, steer: steer * 0.4, drs: false, brake });
  }

  removeRemoteCar(id: string): void {
    const visual = this.remoteVisuals.get(id);
    if (!visual) return;
    this.scene.remove(visual.group);
    this.remoteVisuals.delete(id);
    this.remoteBuffers.delete(id);
  }

  /**
   * Drop render resolution after a sustained slow patch, then recover.
   *
   * The old recovery threshold was 16.5 ms, which a vsync-locked 60 Hz display
   * can never reach (its frame is 16.7 ms), so one slow patch — the first shader
   * compile was enough — pinned the pixel ratio at 1 for the whole session and
   * only a resize changed it. That is the "full-screen and back" fix people
   * were doing. Hitches over 60 ms are tab stalls, not slow rendering, and the
   * opening seconds are a warm-up: neither may degrade the image.
   */
  private adaptQuality(dt: number): void {
    this.qualityWarmup = Math.max(0, this.qualityWarmup - dt);
    if (dt > 0.06 || this.qualityWarmup > 0) {
      this.frameTime = 0;
      this.frameSamples = 0;
      this.qualityTimer = 0;
      return;
    }
    this.frameTime += dt;
    this.frameSamples++;
    this.qualityTimer += dt;
    if (this.qualityTimer < 2.2) return;
    const avg = this.frameTime / Math.max(1, this.frameSamples);
    this.qualityTimer = 0;
    this.frameTime = 0;
    this.frameSamples = 0;
    // Phones stay at pixel ratio 1; recovering quality must not push them to
    // the sharper desktop cap and undo the coarse-pointer saving.
    const native = Math.min(window.devicePixelRatio || 1, this.coarsePointer ? 1 : 1.35);
    if (avg > 0.026 && !this.qualityLow) {
      this.qualityLow = true;
      this.renderer.setPixelRatio(1);
      this.syncComposerSize();
      this.applySkyQuality();
      for (const arms of this.crowdArms) arms.visible = false;
      this.flames.setLowDetail(true);
    } else if (avg < 0.019 && this.qualityLow) {
      this.qualityLow = false;
      this.renderer.setPixelRatio(native);
      this.syncComposerSize();
      this.applySkyQuality();
      for (const arms of this.crowdArms) arms.visible = true;
      this.flames.setLowDetail(this.coarsePointer);
    }
  }

  /** March fewer cloud steps on phones and while adaptive quality is down. */
  private applySkyQuality(): void {
    if (!this.skyMaterial) return;
    this.skyMaterial.uniforms.uSteps.value = this.qualityLow ? 5 : this.coarsePointer ? 6 : 10;
    this.skyMaterial.uniforms.uOctaves.value = this.qualityLow ? 2 : this.coarsePointer ? 2 : 3;
  }

  /** Keep the composer targets in step with the renderer's CSS size and pixel ratio. */
  private syncComposerSize(): void {
    const size = this.renderer.getSize(new THREE.Vector2());
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(size.x, size.y);
  }

  render(): void {
    if (this.disposed) return;
    // Put the blur focus where the road disappears, not always at screen centre.
    const camera = this.rig.camera;
    const focus = new THREE.Vector3(0, 0, -1)
      .applyQuaternion(camera.quaternion)
      .multiplyScalar(260)
      .add(camera.position)
      .project(camera);
    const center = this.blurPass.uniforms.uCenter.value as THREE.Vector2;
    center.set(
      THREE.MathUtils.clamp(focus.x * 0.5 + 0.5, 0.12, 0.88),
      THREE.MathUtils.clamp(focus.y * 0.5 + 0.5, 0.12, 0.88),
    );
    const lens = this.lensPass.uniforms;
    let sunVisible = 0;
    if (this.sunPosition) {
      _sunVec.copy(this.sunPosition).sub(camera.position);
      const distance = _sunVec.length();
      if (distance > 1) {
        _sunVec.multiplyScalar(1 / distance);
        camera.getWorldDirection(_viewDir);
        const facing = _sunVec.dot(_viewDir);
        if (facing > 0.1 && !this.wetWeather) {
          _sunPoint.copy(camera.position).addScaledVector(_sunVec, 1200).project(camera);
          if (_sunPoint.z < 1 && Math.abs(_sunPoint.x) < 1.35 && Math.abs(_sunPoint.y) < 1.35) {
            (lens.uSun.value as THREE.Vector2).set(
              THREE.MathUtils.clamp(_sunPoint.x * 0.5 + 0.5, -0.2, 1.2),
              THREE.MathUtils.clamp(_sunPoint.y * 0.5 + 0.5, -0.2, 1.2),
            );
            const edge = 1 - THREE.MathUtils.smoothstep(
              Math.max(Math.abs(_sunPoint.x), Math.abs(_sunPoint.y)),
              0.95,
              1.35,
            );
            sunVisible = THREE.MathUtils.smoothstep(facing, 0.12, 0.42) * Math.max(0, edge);
          }
        }
      }
    }
    lens.uSunVisible.value = sunVisible;
    lens.uTime.value = this.lensTime;
    lens.uAspect.value = camera.aspect;
    this.composer.render();
  }

  cycleCamera(): CameraMode {
    return this.rig.cycle();
  }

  get cameraMode(): CameraMode {
    return this.rig.mode;
  }

  createGhost(config: CarConfig): void {
    this.removeGhost();
    const ghost = new CarVisual(config, true);
    ghost.group.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        const m = mat as THREE.MeshStandardMaterial;
        m.transparent = true;
        m.opacity = 0.34;
        m.depthWrite = false;
        if (m.emissive) m.emissive.set('#1b6fff');
      }
      mesh.castShadow = false;
      mesh.renderOrder = 1;
    });
    ghost.group.visible = false;
    this.scene.add(ghost.group);
    this.ghost = ghost;
    this.ghostFrames = [];
    this.ghostRecording = [];
    this.ghostRecordClock = 0;
    this.ghostPlayClock = 0;
    this.ghostLapTime = Number.POSITIVE_INFINITY;
  }

  beginGhostLap(): void {
    this.ghostRecording = [];
    this.ghostRecordClock = 0;
  }

  recordGhost(dt: number, car: RaceCar): void {
    if (!this.ghost) return;
    this.ghostRecordClock += dt;
    // Playback samples at 20 Hz, so record at the same cadence. Once the buffer
    // is full the lap keeps running for the driver, but no more frames are kept;
    // dropping the oldest frame used to shift the whole lap forward in time.
    while (this.ghostRecordClock >= 0.05) {
      this.ghostRecordClock -= 0.05;
      if (this.ghostRecording.length < 20000) {
        this.ghostRecording.push({ pos: car.pos.clone(), heading: car.heading, index: car.index });
      }
    }
  }

  /**
   * Keep the fastest completed lap and start replaying it as the ghost.
   * Returns true when this lap replaced the target.
   */
  completeGhostLap(lapTime = Number.POSITIVE_INFINITY): boolean {
    let replaced = false;
    if (this.ghostRecording.length > 2 && lapTime < this.ghostLapTime) {
      this.ghostFrames = this.ghostRecording;
      this.ghostLapTime = lapTime;
      replaced = true;
    }
    this.ghostRecording = [];
    this.ghostRecordClock = 0;
    this.startGhostPlayback();
    return replaced;
  }

  /** Replay a ghost lap loaded from local storage as the target for this session. */
  loadGhostLap(samples: GhostSample[], lapTime: number): void {
    if (!this.ghost || samples.length < 3) return;
    this.ghostFrames = samples.map(([x, y, z, heading, index]) => ({
      pos: new THREE.Vector3(x, y, z),
      heading,
      index: Math.max(0, Math.min(this.track.samples.length - 1, Math.round(index))),
    }));
    this.ghostLapTime = lapTime;
    // Playback waits for lights out (stepCountdown calls startGhostPlayback),
    // so the target lap does not run while the player is held on the grid.
    this.ghost.group.visible = false;
    this.ghostPlayClock = 0;
  }

  /** Compact the current ghost lap for storage. */
  exportGhostLap(): GhostSample[] | null {
    if (this.ghostFrames.length < 3) return null;
    return this.ghostFrames.map((frame) => [
      Math.round(frame.pos.x * 100) / 100,
      Math.round(frame.pos.y * 100) / 100,
      Math.round(frame.pos.z * 100) / 100,
      Math.round(frame.heading * 1000) / 1000,
      frame.index,
    ]);
  }

  startGhostPlayback(): void {
    if (!this.ghost) return;
    this.ghost.group.visible = this.ghostFrames.length > 2;
    this.ghostPlayClock = 0;
  }

  setCarVisible(index: number, visible: boolean): void {
    const visual = this.visuals[index];
    if (visual) visual.group.visible = visible;
  }

  updateGhost(dt: number, speedFactor = 1): void {
    if (!this.ghost || !this.ghost.group.visible) return;
    this.ghostPlayClock += dt * speedFactor;
    const fps = 20;
    const raw = this.ghostPlayClock * fps;
    const i = Math.floor(raw);
    const t = raw - i;
    const a = this.ghostFrames[Math.min(i, this.ghostFrames.length - 1)];
    const b = this.ghostFrames[Math.min(i + 1, this.ghostFrames.length - 1)];
    if (!a || !b) return;
    const pos = new THREE.Vector3().lerpVectors(a.pos, b.pos, t);
    const heading = a.heading + shortestAngle(a.heading, b.heading) * t;
    const sample = this.track.samples[a.index];
    const basis = new THREE.Matrix4().makeBasis(sample.right, sample.up, sample.tangent);
    const q = new THREE.Quaternion().setFromRotationMatrix(basis);
    const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading - Math.atan2(sample.tangent.x, sample.tangent.z));
    this.ghost.group.position.copy(pos);
    this.ghost.group.quaternion.copy(q).multiply(yaw);
    this.ghost.update(dt, { speed: 55, steer: 0, drs: false, brake: 0 });
    if (i >= this.ghostFrames.length - 2) this.ghost.group.visible = false;
  }

  removeGhost(): void {
    if (this.ghost) {
      this.scene.remove(this.ghost.group);
      this.ghost = null;
      this.ghostFrames = [];
      this.ghostRecording = [];
      this.ghostRecordClock = 0;
      this.ghostPlayClock = 0;
      this.ghostLapTime = Number.POSITIVE_INFINITY;
    }
  }

  resize(): void {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.renderer.setSize(w, h, false);
    this.rig.resize(w / h);
    this.syncComposerSize();
  }

  dispose(): void {
    this.disposed = true;
    this.removeGhost();
    this.sparks.dispose();
    this.smoke.dispose();
    this.flames.dispose();
    this.composer.dispose();
    for (const visual of this.remoteVisuals.values()) this.scene.remove(visual.group);
    this.remoteVisuals.clear();
    this.renderer.dispose();
    // Shared geometry and materials are reused across sessions; never dispose
    // them here or a restart would render an empty car.
  }
}

const _sunVec = new THREE.Vector3();
const _viewDir = new THREE.Vector3();
const _sunPoint = new THREE.Vector3();

function shortestAngle(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
