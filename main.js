import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { LINES, project, buildStationIndex } from './subway-data.js';

// ============== Scene setup ==============
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x06080f, 350, 1100);

const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    5000
);
camera.position.set(180, 230, 320);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x06080f, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// CSS2D renderer for station name labels overlay
const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '0';
labelRenderer.domElement.style.pointerEvents = 'none';
container.appendChild(labelRenderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 60;
controls.maxDistance = 900;
controls.maxPolarAngle = Math.PI * 0.49; // prevent going below ground
controls.target.set(0, 0, 0);

// ============== Lights ==============
scene.add(new THREE.AmbientLight(0xffffff, 0.55));

const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
keyLight.position.set(220, 380, 180);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.left = -400;
keyLight.shadow.camera.right = 400;
keyLight.shadow.camera.top = 400;
keyLight.shadow.camera.bottom = -400;
keyLight.shadow.camera.near = 50;
keyLight.shadow.camera.far = 900;
keyLight.shadow.bias = -0.0005;
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x7cc4ff, 0.45);
rimLight.position.set(-200, 120, -150);
scene.add(rimLight);

const fillLight = new THREE.HemisphereLight(0x9bb6ff, 0x191f2c, 0.4);
scene.add(fillLight);

// ============== Ground ==============
const groundSize = 2400;
const groundGeom = new THREE.PlaneGeometry(groundSize, groundSize, 1, 1);
const groundMat = new THREE.MeshStandardMaterial({
    color: 0x0c1018,
    roughness: 0.95,
    metalness: 0.0
});
const ground = new THREE.Mesh(groundGeom, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -25;
ground.receiveShadow = true;
scene.add(ground);

// Subtle grid for spatial reference
const grid = new THREE.GridHelper(groundSize, 60, 0x1a2332, 0x121821);
grid.position.y = -24.9;
grid.material.transparent = true;
grid.material.opacity = 0.45;
scene.add(grid);

// ============== Build subway lines as 3D tubes ==============
const TUBE_RADIUS = 2.2;
const TUBE_SEGMENTS_PER_UNIT = 0.35; // controls tube smoothness
const STATION_RADIUS = 3.4;
const ELEVATION_SCALE = 1.4; // multiply line.elevation -> y position

const stationIndex = buildStationIndex(LINES);
const lineGroups = new Map(); // line.id -> THREE.Group
const lineVisibility = new Map(); // line.id -> bool
const stationMeshes = []; // for raycasting

const linesRoot = new THREE.Group();
scene.add(linesRoot);

const stationsRoot = new THREE.Group();
scene.add(stationsRoot);

// Build each line as a smooth catmull-rom tube
for (const line of LINES) {
    const group = new THREE.Group();
    group.name = `line-${line.id}`;
    const y = line.elevation * ELEVATION_SCALE;

    // Build curve points
    const points = line.stations.map(([, , lat, lng]) => {
        const { x, z } = project(lat, lng);
        return new THREE.Vector3(x, y, z);
    });

    if (points.length < 2) continue;

    const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);

    // Estimate length to choose segment count
    const approxLen = curve.getLength();
    let segments = Math.max(40, Math.floor(approxLen * TUBE_SEGMENTS_PER_UNIT));
    if (!Number.isFinite(segments) || segments <= 0) segments = 64;

    let tubeGeom;
    try {
        tubeGeom = new THREE.TubeGeometry(curve, segments, TUBE_RADIUS, 12, false);
    } catch (err) {
        console.error('TubeGeometry failed for line', line.id, err);
        continue;
    }
    const baseColor = new THREE.Color(line.color);

    const tubeMat = new THREE.MeshStandardMaterial({
        color: baseColor,
        roughness: 0.35,
        metalness: 0.15,
        emissive: baseColor.clone().multiplyScalar(0.18),
        emissiveIntensity: 1.0
    });
    const tubeMesh = new THREE.Mesh(tubeGeom, tubeMat);
    tubeMesh.castShadow = true;
    tubeMesh.receiveShadow = true;
    group.add(tubeMesh);

    // Glow underlayer (slightly larger, additive transparent)
    const glowGeom = new THREE.TubeGeometry(curve, Math.max(20, Math.floor(segments / 2)), TUBE_RADIUS * 1.7, 8, false);
    const glowMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const glowMesh = new THREE.Mesh(glowGeom, glowMat);
    group.add(glowMesh);

    // End caps (hemispheres) so tubes don't look chopped off
    const capGeom = new THREE.SphereGeometry(TUBE_RADIUS, 16, 12);
    const capMat = tubeMat.clone();
    const capStart = new THREE.Mesh(capGeom, capMat);
    capStart.position.copy(points[0]);
    capStart.castShadow = true;
    group.add(capStart);
    const capEnd = new THREE.Mesh(capGeom, capMat);
    capEnd.position.copy(points[points.length - 1]);
    capEnd.castShadow = true;
    group.add(capEnd);

    // Vertical "drop" from each station to ground (subtle pole) for depth cues
    // Skip this to keep clean look; uncomment for ribcage effect.

    linesRoot.add(group);
    lineGroups.set(line.id, group);
    lineVisibility.set(line.id, true);
}

// ============== Stations ==============
// Major hub / terminal stations get permanent labels.
const MAJOR_STATIONS = new Set([
    'Shibuya', 'Shinjuku', 'Tokyo', 'Ueno', 'Ikebukuro', 'Asakusa',
    'Ginza', 'Roppongi', 'Kita-senju', 'Meguro', 'Otemachi'
]);

// Terminal / endpoint stations to label (one per line endpoint).
const TERMINAL_STATIONS = new Set([
    'Wakoshi', 'Shin-kiba', 'Nishi-funabashi', 'Hikarigaoka',
    'Akabane-iwabuchi', 'Naka-meguro', 'Yoyogi-uehara', 'Oshiage',
    'Nishi-magome', 'Motoyawata', 'Ogikubo', 'Nishi-takashimadaira',
    'Kita-ayase', 'Nakano'
]);

// White rings/spheres at each unique station, placed at the average elevation
// of all lines passing through it (so the ring sits among its tubes).

const stationGeom = new THREE.SphereGeometry(STATION_RADIUS, 24, 18);
const stationMatBase = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.25,
    metalness: 0.1,
    emissive: 0xffffff,
    emissiveIntensity: 0.25
});

// Vertical connector between station node and each line tube it touches
const connectorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.55,
    roughness: 0.4,
    metalness: 0.2
});

for (const station of stationIndex.values()) {
    const elevations = station.lines.map(l => l.elevation * ELEVATION_SCALE);
    const minY = Math.min(...elevations);
    const maxY = Math.max(...elevations);
    const midY = (minY + maxY) / 2;

    // Single station node placed at mid elevation (or single line elevation)
    const node = new THREE.Mesh(stationGeom, stationMatBase.clone());
    node.position.set(station.x, midY, station.z);
    node.castShadow = true;
    node.userData = { type: 'station', station };
    stationsRoot.add(node);
    stationMeshes.push(node);

    // For interchange stations spanning multiple elevations, add a thin
    // vertical white connector spanning the elevation range.
    if (maxY - minY > 0.5) {
        const height = maxY - minY;
        const connGeom = new THREE.CylinderGeometry(0.6, 0.6, height, 10, 1, true);
        const conn = new THREE.Mesh(connGeom, connectorMat);
        conn.position.set(station.x, midY, station.z);
        node.userData.connector = conn;
        stationsRoot.add(conn);

        // Small ring/dot at each line elevation
        for (const ly of elevations) {
            const dotGeom = new THREE.SphereGeometry(STATION_RADIUS * 0.55, 16, 12);
            const dot = new THREE.Mesh(dotGeom, stationMatBase.clone());
            dot.position.set(station.x, ly, station.z);
            dot.castShadow = true;
            stationsRoot.add(dot);
        }
    }

    // Labels: only major hubs and terminals get always-on labels.
    const isMajor = MAJOR_STATIONS.has(station.name);
    const isTerminal = TERMINAL_STATIONS.has(station.name);
    if (isMajor || isTerminal) {
        const div = document.createElement('div');
        div.className = 'station-label';
        const fontSize = isMajor ? 12 : 10;
        const weight = isMajor ? 700 : 500;
        const color = isMajor ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)';
        div.style.cssText = `
            font-family: 'Inter', 'Noto Sans JP', sans-serif;
            font-size: ${fontSize}px;
            font-weight: ${weight};
            color: ${color};
            background: rgba(8,10,16,0.6);
            padding: 2px 7px;
            border-radius: 4px;
            border: 1px solid rgba(255,255,255,0.08);
            pointer-events: none;
            white-space: nowrap;
            transform: translateY(-22px);
            text-shadow: 0 1px 3px rgba(0,0,0,0.7);
            letter-spacing: 0.01em;
        `;
        div.textContent = station.name;
        const label = new CSS2DObject(div);
        label.position.set(0, STATION_RADIUS + 1, 0);
        node.add(label);
    }
}

// ============== Camera framing: fit bounds of all stations ==============
{
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const s of stationIndex.values()) {
        if (s.x < minX) minX = s.x;
        if (s.x > maxX) maxX = s.x;
        if (s.z < minZ) minZ = s.z;
        if (s.z > maxZ) maxZ = s.z;
    }
    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;
    const sizeX = maxX - minX;
    const sizeZ = maxZ - minZ;
    const maxSize = Math.max(sizeX, sizeZ);

    controls.target.set(cx, 8, cz);

    // Position camera to fit content with some padding.
    // For 50° vertical FOV and our aspect, distance ~= maxSize / (2 * tan(fov/2)) * paddingFactor.
    const fovRad = camera.fov * Math.PI / 180;
    const distance = (maxSize * 0.65) / (2 * Math.tan(fovRad / 2));
    // Place camera at a 35° elevation angle, looking from south-east for nice 3D feel.
    const elevAngle = Math.PI / 180 * 38;
    const azimAngle = Math.PI / 180 * 35;
    camera.position.set(
        cx + distance * Math.cos(elevAngle) * Math.sin(azimAngle),
        controls.target.y + distance * Math.sin(elevAngle),
        cz + distance * Math.cos(elevAngle) * Math.cos(azimAngle)
    );
    camera.lookAt(controls.target);
}

// ============== Legend UI ==============
const metroUl = document.getElementById('metro-lines');
const toeiUl = document.getElementById('toei-lines');

for (const line of LINES) {
    const li = document.createElement('li');
    li.className = 'line-item';
    li.dataset.lineId = line.id;
    li.innerHTML = `
        <div class="line-letter" style="background:${line.color}">${line.letter}</div>
        <div style="display:flex;flex-direction:column;flex:1;min-width:0;">
            <div class="line-name">${line.name.replace(' Line', '')}</div>
            <div class="line-name-jp">${line.nameJp}</div>
        </div>
    `;
    li.addEventListener('click', () => toggleLine(line.id));
    li.addEventListener('mouseenter', () => highlightLine(line.id, true));
    li.addEventListener('mouseleave', () => highlightLine(line.id, false));
    if (line.operator === 'metro') metroUl.appendChild(li);
    else toeiUl.appendChild(li);
}

function toggleLine(id) {
    const visible = !lineVisibility.get(id);
    lineVisibility.set(id, visible);
    const group = lineGroups.get(id);
    if (group) group.visible = visible;
    document.querySelector(`[data-line-id="${id}"]`).classList.toggle('disabled', !visible);
}

function highlightLine(id, on) {
    const group = lineGroups.get(id);
    if (!group) return;
    group.traverse(obj => {
        if (obj.isMesh && obj.material) {
            if (on) {
                obj.material.userData._origEmissive ??= obj.material.emissiveIntensity ?? 0;
                if (obj.material.emissive) obj.material.emissiveIntensity = 1.6;
            } else {
                if (obj.material.emissive && obj.material.userData._origEmissive !== undefined) {
                    obj.material.emissiveIntensity = obj.material.userData._origEmissive;
                }
            }
        }
    });
    // Dim other lines slightly
    for (const [otherId, otherGroup] of lineGroups) {
        if (otherId === id) continue;
        otherGroup.traverse(obj => {
            if (obj.isMesh && obj.material) {
                if (on) {
                    obj.material.userData._origOpacity ??= obj.material.opacity;
                    obj.material.userData._origTransparent ??= obj.material.transparent;
                    obj.material.transparent = true;
                    obj.material.opacity = 0.18;
                } else {
                    if (obj.material.userData._origOpacity !== undefined) {
                        obj.material.opacity = obj.material.userData._origOpacity;
                        obj.material.transparent = obj.material.userData._origTransparent;
                    }
                }
            }
        });
    }
}

document.getElementById('toggle-all').addEventListener('click', (e) => {
    const anyVisible = [...lineVisibility.values()].some(v => v);
    const newState = !anyVisible;
    for (const [id] of lineVisibility) {
        lineVisibility.set(id, newState);
        const g = lineGroups.get(id);
        if (g) g.visible = newState;
        document.querySelector(`[data-line-id="${id}"]`).classList.toggle('disabled', !newState);
    }
    e.target.textContent = newState ? 'Hide all' : 'Show all';
});

// ============== Hover interaction (raycaster) ==============
const raycaster = new THREE.Raycaster();
raycaster.params.Mesh = { threshold: 0 };
const pointer = new THREE.Vector2();
const tooltip = document.getElementById('tooltip');
const infoPanel = document.getElementById('info-panel');
let hoveredMesh = null;

function onPointerMove(event) {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(stationMeshes, false);
    const hit = hits[0]?.object ?? null;

    if (hit !== hoveredMesh) {
        if (hoveredMesh) {
            hoveredMesh.scale.setScalar(1);
            hoveredMesh.material.emissiveIntensity = 0.25;
        }
        hoveredMesh = hit;
        if (hoveredMesh) {
            hoveredMesh.scale.setScalar(1.6);
            hoveredMesh.material.emissiveIntensity = 1.0;
            const s = hoveredMesh.userData.station;
            tooltip.hidden = false;
            tooltip.innerHTML = `${s.name}<span class="jp">${s.nameJp}</span>`;
            updateInfoPanel(s);
        } else {
            tooltip.hidden = true;
            renderEmptyInfo();
        }
    }

    if (hoveredMesh) {
        tooltip.style.left = `${event.clientX}px`;
        tooltip.style.top = `${event.clientY}px`;
    }
}
window.addEventListener('pointermove', onPointerMove);

function renderEmptyInfo() {
    infoPanel.innerHTML = '<div class="info-empty">Hover a station to see details</div>';
}

function updateInfoPanel(station) {
    const tags = station.lines.map(l =>
        `<div class="line-tag"><div class="dot" style="background:${l.color}">${l.letter}</div>${l.name.replace(' Line', '')}</div>`
    ).join('');
    infoPanel.innerHTML = `
        <div class="station-info">
            <div>
                <div class="station-name-en">${station.name}</div>
                <div class="station-name-jp">${station.nameJp} Station</div>
            </div>
            <div class="station-lines">${tags}</div>
        </div>
    `;
}

// ============== Resize handling ==============
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
});

// ============== Idle camera auto-rotate (subtle) ==============
let lastInteract = performance.now();
controls.addEventListener('start', () => { lastInteract = performance.now(); });
controls.addEventListener('change', () => { lastInteract = performance.now(); });

// ============== Animation loop ==============
const clock = new THREE.Clock();
function animate() {
    const dt = clock.getDelta();
    const idle = (performance.now() - lastInteract) > 4000;
    if (idle) {
        // gentle rotation around target
        const speed = 0.04;
        const target = controls.target;
        const offset = camera.position.clone().sub(target);
        const angle = speed * dt;
        const cos = Math.cos(angle), sin = Math.sin(angle);
        const nx = offset.x * cos - offset.z * sin;
        const nz = offset.x * sin + offset.z * cos;
        offset.x = nx; offset.z = nz;
        camera.position.copy(target).add(offset);
        camera.lookAt(target);
    }
    controls.update();
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();

// Hide loader once first frame is up
requestAnimationFrame(() => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 250);
});
