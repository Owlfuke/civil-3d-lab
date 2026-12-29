import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class ThreeStage {
  constructor(containerEl, canvasEl, labelsEl) {
    this.container = containerEl;
    this.canvas = canvasEl;
    this.labelsEl = labelsEl;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.camera.position.set(7.5, 5.2, 9.5);

    this.renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.maxDistance = 42;
    this.controls.minDistance = 2.2;
    this.controls.maxPolarAngle = Math.PI * 0.495;

    this._setupLightingAndEnvironment();

    this.labGroup = new THREE.Group();
    this.scene.add(this.labGroup);

    this.labels = [];
    this.animateCb = null;
    this.clock = new THREE.Clock();
    this._tempVec = new THREE.Vector3();

    this._resizeObserver = new ResizeObserver(() => this.resize());
    this._resizeObserver.observe(this.container);
    this.resize();

    this._raf = requestAnimationFrame(() => this._loop());
  }

  _setupLightingAndEnvironment() {
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.95);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(10, 16, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 45;
    const d = 12;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rim.position.set(-10, 8, -10);
    this.scene.add(rim);

    // Subtle CAD blueprint ground grid
    const grid = new THREE.GridHelper(24, 24, 0x38bdf8, 0x1e3a5f);
    grid.position.y = -0.01;
    grid.material.opacity = 0.34;
    grid.material.transparent = true;
    this.scene.add(grid);

    const floorGeo = new THREE.PlaneGeometry(28, 28);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.28 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  resize() {
    const w = Math.max(this.container.clientWidth, 100);
    const h = Math.max(this.container.clientHeight, 100);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  clearLab() {
    this.animateCb = null;
    this.setLabels([]);
    while (this.labGroup.children.length > 0) {
      const child = this.labGroup.children.pop();
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }
  }

  setCameraPreset(preset, target = new THREE.Vector3(0, 1.2, 0), dist = 10) {
    this.controls.target.copy(target);
    if (preset === 'front') {
      this.camera.position.set(target.x, target.y + 0.4, target.z + dist);
    } else if (preset === 'side') {
      this.camera.position.set(target.x + dist, target.y + 0.4, target.z);
    } else if (preset === 'top') {
      this.camera.position.set(target.x, target.y + dist * 1.15, target.z + 0.01);
    } else {
      // iso
      this.camera.position.set(target.x + dist * 0.72, target.y + dist * 0.52, target.z + dist * 0.85);
    }
    this.controls.update();
  }

  setLabels(labelDefs) {
    // labelDefs: [{ pos: THREE.Vector3, text: string, variant?: 'red'|'blue'|'gold'|'green' }]
    this.labels = labelDefs.map((def) => {
      const el = document.createElement('div');
      el.className = `three-label ${def.variant || ''}`;
      el.textContent = def.text;
      return { ...def, el };
    });
    this.labelsEl.innerHTML = '';
    for (const item of this.labels) {
      this.labelsEl.appendChild(item.el);
    }
  }

  _updateLabels() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    for (const item of this.labels) {
      this._tempVec.copy(item.pos).project(this.camera);
      if (this._tempVec.z > 1) {
        item.el.style.display = 'none';
      } else {
        item.el.style.display = 'block';
        const rawX = (this._tempVec.x * 0.5 + 0.5) * w;
        const rawY = (-this._tempVec.y * 0.5 + 0.5) * h;
        const padX = Math.min(82, w * 0.18);
        const x = Math.max(padX, Math.min(w - padX, rawX));
        const y = Math.max(22, Math.min(h - 54, rawY));
        item.el.style.left = `${x}px`;
        item.el.style.top = `${y}px`;
      }
    }
  }

  _loop() {
    this._raf = requestAnimationFrame(() => this._loop());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    if (this.animateCb) this.animateCb(elapsed, dt);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._updateLabels();
  }
}

// Helper: 3D force arrow built from cylinder + cone (looks cleaner than ArrowHelper)
export function createForceArrow3D(length, color = 0xef4444, radius = 0.055) {
  const g = new THREE.Group();
  const headLen = Math.min(0.32, length * 0.34);
  const shaftLen = Math.max(0.05, length - headLen);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.15 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, shaftLen, 12), mat);
  shaft.position.y = headLen + shaftLen / 2;
  shaft.castShadow = true;
  g.add(shaft);

  const head = new THREE.Mesh(new THREE.ConeGeometry(radius * 2.4, headLen, 14), mat);
  head.rotation.x = Math.PI; // points downward along -Y by default
  head.position.y = headLen / 2;
  head.castShadow = true;
  g.add(head);
  return g;
}
