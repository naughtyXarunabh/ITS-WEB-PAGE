// Three.js Optimized Animation System
let scenes = {};
let mouse = { x: 0, y: 0 };
let clock = new THREE.Clock();

// Initialize optimized Three.js scenes
function initThreeJS() {
    createFloatingGeometry();
    createParticleNetwork();
    createEventsAnimation();
    createPresidentBioAnimation();
    
    // Global mouse tracking
    document.addEventListener('mousemove', updateMouse);
    window.addEventListener('resize', handleResize);
    
    animate();
}

// Optimized Floating 3D Geometry
function createFloatingGeometry() {
    const containers = document.querySelectorAll('section');
    
    containers.forEach((container, index) => {
        if (index === 0 || index > 3) return; // Limit to 3 sections only
        
        const canvas = document.createElement('canvas');
        canvas.className = 'floating-geometry';
        canvas.style.cssText = `
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            pointer-events: none; z-index: 1; opacity: 0.4;
        `;
        container.style.position = 'relative';
        container.appendChild(canvas);
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.offsetWidth / container.offsetHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
        
        renderer.setSize(container.offsetWidth, container.offsetHeight);
        camera.position.z = 5;
        
        // Reduced geometries - only 3 per section
        const geometries = [
            new THREE.TetrahedronGeometry(0.5),
            new THREE.OctahedronGeometry(0.5),
            new THREE.IcosahedronGeometry(0.5)
        ];
        
        const meshes = [];
        for (let i = 0; i < 3; i++) {
            const geometry = geometries[i];
            const material = new THREE.MeshBasicMaterial({
                color: new THREE.Color().setHSL(Math.random(), 0.8, 0.6),
                wireframe: true,
                transparent: true,
                opacity: 0.3
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 2
            );
            
            scene.add(mesh);
            meshes.push(mesh);
        }
        
        scenes[`floating_${index}`] = { scene, camera, renderer, meshes };
    });
}

// Simplified Particle Network
function createParticleNetwork() {
    const aboutSection = document.querySelector('#about');
    if (!aboutSection) return;
    
    const canvas = document.createElement('canvas');
    canvas.className = 'particle-network';
    canvas.style.cssText = `
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; z-index: 1; opacity: 0.2;
    `;
    aboutSection.style.position = 'relative';
    aboutSection.appendChild(canvas);
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, aboutSection.offsetWidth / aboutSection.offsetHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    
    renderer.setSize(aboutSection.offsetWidth, aboutSection.offsetHeight);
    camera.position.z = 5;
    
    // Reduced nodes from 50 to 15
    const nodeCount = 15;
    const nodes = [];
    
    for (let i = 0; i < nodeCount; i++) {
        const geometry = new THREE.SphereGeometry(0.02, 6, 6); // Reduced segments
        const material = new THREE.MeshBasicMaterial({ color: 0x00ffff });
        const node = new THREE.Mesh(geometry, material);
        
        node.position.set(
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 1
        );
        
        scene.add(node);
        nodes.push(node);
    }
    
    scenes.network = { scene, camera, renderer, nodes };
}

// Events Section Animation - Heavy
function createEventsAnimation() {
    const eventsSection = document.querySelector('#events');
    if (!eventsSection) return;
    
    const canvas = document.createElement('canvas');
    canvas.className = 'events-animation';
    canvas.style.cssText = `
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; z-index: 1; opacity: 0.5;
    `;
    eventsSection.style.position = 'relative';
    eventsSection.appendChild(canvas);
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, eventsSection.offsetWidth / eventsSection.offsetHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    
    renderer.setSize(eventsSection.offsetWidth, eventsSection.offsetHeight);
    camera.position.z = 10;
    
    // Heavy particle system
    const particleCount = 150;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = [];
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
        
        colors[i * 3] = Math.random();
        colors[i * 3 + 1] = Math.random();
        colors[i * 3 + 2] = 1;
        
        velocities.push({
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.01
        });
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    // Multiple rotating geometries
    const geometries = [];
    const shapes = [
        new THREE.BoxGeometry(0.5, 0.5, 0.5),
        new THREE.TetrahedronGeometry(0.4),
        new THREE.OctahedronGeometry(0.4),
        new THREE.IcosahedronGeometry(0.3)
    ];
    
    for (let i = 0; i < 15; i++) {
        const geometry = shapes[Math.floor(Math.random() * shapes.length)];
        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color().setHSL(Math.random(), 0.8, 0.6),
            wireframe: true,
            transparent: true,
            opacity: 0.4
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (Math.random() - 0.5) * 18,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 6
        );
        scene.add(mesh);
        geometries.push(mesh);
    }
    
    // Connecting lines
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    for (let i = 0; i < 50; i++) {
        linePositions.push(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 8
        );
    }
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.3 });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);
    
    scenes.events = { scene, camera, renderer, particles, positions, geometries, velocities, lines };
}

// President Bio Background Animation - Heavy
function createPresidentBioAnimation() {
    const teamSection = document.querySelector('#team');
    if (!teamSection) return;
    
    const canvas = document.createElement('canvas');
    canvas.className = 'president-bio-animation';
    canvas.style.cssText = `
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none; z-index: 1; opacity: 0.4;
    `;
    teamSection.style.position = 'relative';
    teamSection.appendChild(canvas);
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, teamSection.offsetWidth / teamSection.offsetHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    
    renderer.setSize(teamSection.offsetWidth, teamSection.offsetHeight);
    camera.position.z = 8;
    
    // Heavy matrix rain
    const rainCount = 100;
    const rainGeometry = new THREE.BufferGeometry();
    const rainPositions = new Float32Array(rainCount * 3);
    const rainVelocities = [];
    
    for (let i = 0; i < rainCount; i++) {
        rainPositions[i * 3] = (Math.random() - 0.5) * 25;
        rainPositions[i * 3 + 1] = Math.random() * 15;
        rainPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
        rainVelocities.push(Math.random() * 0.05 + 0.02);
    }
    
    rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    const rainMaterial = new THREE.PointsMaterial({
        color: 0x00ff00,
        size: 0.06,
        transparent: true,
        opacity: 0.6
    });
    const rain = new THREE.Points(rainGeometry, rainMaterial);
    scene.add(rain);
    
    // Multiple geometric shapes
    const shapes = [];
    const shapeTypes = [
        new THREE.RingGeometry(0.2, 0.5, 8),
        new THREE.TorusGeometry(0.3, 0.1, 8, 16),
        new THREE.ConeGeometry(0.3, 0.6, 8),
        new THREE.CylinderGeometry(0.2, 0.2, 0.8, 8)
    ];
    
    for (let i = 0; i < 20; i++) {
        const geometry = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color().setHSL(0, 0, Math.random() * 0.3),
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        const shape = new THREE.Mesh(geometry, material);
        shape.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 6
        );
        scene.add(shape);
        shapes.push(shape);
    }
    
    scenes.presidentBio = { scene, camera, renderer, rain, rainPositions, rainVelocities, shapes };
}

// Optimized animation loop
function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();
    
    // Floating geometry animations - reduced frequency
    Object.keys(scenes).forEach(key => {
        if (key.startsWith('floating_')) {
            const scene = scenes[key];
            scene.meshes.forEach((mesh, i) => {
                mesh.rotation.x += 0.005; // Reduced rotation speed
                mesh.rotation.y += 0.008;
            });
            scene.renderer.render(scene.scene, scene.camera);
        }
    });
    
    // Network animation - simplified
    if (scenes.network) {
        scenes.network.nodes.forEach((node, i) => {
            node.rotation.x += 0.005; // Reduced rotation
        });
        scenes.network.renderer.render(scenes.network.scene, scenes.network.camera);
    }
    
    // Events animation - intensive
    if (scenes.events) {
        scenes.events.particles.rotation.y += 0.005;
        scenes.events.particles.rotation.x += 0.002;
        
        const positions = scenes.events.positions;
        for (let i = 0; i < positions.length / 3; i++) {
            positions[i * 3] += scenes.events.velocities[i].x;
            positions[i * 3 + 1] += scenes.events.velocities[i].y;
            positions[i * 3 + 2] += scenes.events.velocities[i].z;
            
            // Boundary check
            if (Math.abs(positions[i * 3]) > 10) scenes.events.velocities[i].x *= -1;
            if (Math.abs(positions[i * 3 + 1]) > 8) scenes.events.velocities[i].y *= -1;
        }
        scenes.events.particles.geometry.attributes.position.needsUpdate = true;
        
        // Animate geometries
        scenes.events.geometries.forEach((mesh, i) => {
            mesh.rotation.x += 0.02;
            mesh.rotation.y += 0.015;
            mesh.rotation.z += 0.01;
            mesh.position.y += Math.sin(time + i) * 0.003;
        });
        
        // Animate lines
        scenes.events.lines.rotation.z += 0.001;
        
        scenes.events.renderer.render(scenes.events.scene, scenes.events.camera);
    }
    
    // President bio animation - intensive
    if (scenes.presidentBio) {
        // Heavy matrix rain
        const rainPositions = scenes.presidentBio.rainPositions;
        for (let i = 0; i < rainPositions.length / 3; i++) {
            rainPositions[i * 3 + 1] -= scenes.presidentBio.rainVelocities[i];
            if (rainPositions[i * 3 + 1] < -8) {
                rainPositions[i * 3 + 1] = 8;
            }
        }
        scenes.presidentBio.rain.geometry.attributes.position.needsUpdate = true;
        
        // Animate shapes intensively
        scenes.presidentBio.shapes.forEach((shape, i) => {
            shape.rotation.x += 0.015;
            shape.rotation.y += 0.02;
            shape.rotation.z += 0.01;
            shape.position.x += Math.sin(time + i) * 0.002;
            shape.position.y += Math.cos(time + i) * 0.001;
        });
        
        scenes.presidentBio.renderer.render(scenes.presidentBio.scene, scenes.presidentBio.camera);
    }
}

function updateMouse(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

function handleResize() {
    Object.values(scenes).forEach(scene => {
        if (scene.camera && scene.renderer) {
            const container = scene.renderer.domElement.parentElement;
            scene.camera.aspect = container.offsetWidth / container.offsetHeight;
            scene.camera.updateProjectionMatrix();
            scene.renderer.setSize(container.offsetWidth, container.offsetHeight);
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initThreeJS);
