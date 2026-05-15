class PortfolioScene {
    constructor() {
        this.canvas = document.getElementById('heroCanvas');
        if (!this.canvas) {
            return;
        }

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.starField = null;
        this.mouse = { x: 0, y: 0 };
        this.clock = null;

        this.init();
    }

    init() {
        if (!window.THREE) {
            console.warn('Three.js is not loaded yet. Delaying hero scene initialization.');
            if (typeof window !== 'undefined') {
                window.addEventListener('load', () => {
                    if (window.THREE) {
                        this.init();
                    }
                }, { once: true });
            }
            return;
        }

        this.clock = new THREE.Clock();

        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2('#05040b', 0.05);

        const width = window.innerWidth;
        const height = window.innerHeight;

        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        this.camera.position.set(0, 0, 8);

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: false
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.4));
        this.renderer.setSize(width, height);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.shadowMap.enabled = true;
        this.renderer.setClearColor(0x05040b, 0);

        this.addLights();
        this.addGeometry();
        this.createStarfield();
        this.addEventListeners();
        this.animate();
    }

    addLights() {
        const ambient = new THREE.AmbientLight('#8b5cf6', 0.45);
        this.scene.add(ambient);

        const cyan = new THREE.PointLight('#22d3ee', 1.4, 20);
        cyan.position.set(4, 2, 5);
        this.scene.add(cyan);

        const violet = new THREE.PointLight('#a855f7', 1.3, 20);
        violet.position.set(-3, 1.5, 4);
        this.scene.add(violet);

        const rim = new THREE.DirectionalLight('#ffffff', 0.2);
        rim.position.set(-1, 3, 2);
        this.scene.add(rim);
    }

    addGeometry() {
        const ringMaterial = new THREE.MeshPhysicalMaterial({
            color: '#8b5cf6',
            metalness: 0.7,
            roughness: 0.18,
            transmission: 0.85,
            thickness: 0.8,
            clearcoat: 0.6,
            clearcoatRoughness: 0.1,
            emissive: '#4f46e5',
            emissiveIntensity: 0.45
        });

        const ring = new THREE.Mesh(
            new THREE.TorusKnotGeometry(0.88, 0.24, 170, 24),
            ringMaterial
        );
        ring.rotation.x = 0.9;
        ring.rotation.y = -0.6;
        ring.castShadow = true;
        ring.receiveShadow = true;
        this.scene.add(ring);
        this.objects.push(ring);

        const coreMaterial = new THREE.MeshStandardMaterial({
            color: '#22d3ee',
            emissive: '#3b82f6',
            emissiveIntensity: 0.9,
            metalness: 0.1,
            roughness: 0.15,
            transparent: true,
            opacity: 0.96
        });

        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 2), coreMaterial);
        core.position.set(0, 0, 0);
        this.scene.add(core);
        this.objects.push(core);

        const cubeMaterial = new THREE.MeshStandardMaterial({
            color: '#a855f7',
            emissive: '#8b5cf6',
            emissiveIntensity: 0.75,
            metalness: 0.4,
            roughness: 0.25
        });

        const cube = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), cubeMaterial);
        cube.position.set(-2.3, 0.8, -0.6);
        cube.rotation.set(0.4, -0.4, 0.1);
        this.scene.add(cube);
        this.objects.push(cube);

        const edgeMaterial = new THREE.LineBasicMaterial({ color: '#7c3aed', opacity: 0.7, transparent: true });
        const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 1.15, 1.15));
        const edgeLines = new THREE.LineSegments(edgeGeo, edgeMaterial);
        edgeLines.position.copy(cube.position);
        this.scene.add(edgeLines);
        this.objects.push(edgeLines);
    }

    createStarfield() {
        const count = 400;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({ size: 0.045, color: '#dbeafe', transparent: true, opacity: 0.55 });
        this.starField = new THREE.Points(geometry, material);
        this.scene.add(this.starField);
    }

    addEventListeners() {
        window.addEventListener('resize', this.onResize.bind(this));
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        document.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: true });
    }

    onResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.4));
    }

    onMouseMove(event) {
        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = -(event.clientY / window.innerHeight) * 2 + 1;
        this.mouse.x = x;
        this.mouse.y = y;
    }

    onTouchMove(event) {
        if (!event.touches || !event.touches[0]) return;
        const touch = event.touches[0];
        const x = (touch.clientX / window.innerWidth) * 2 - 1;
        const y = -(touch.clientY / window.innerHeight) * 2 + 1;
        this.mouse.x = x;
        this.mouse.y = y;
    }

    animate() {
        const elapsed = this.clock.getElapsedTime();

        if (this.objects.length > 0) {
            this.objects.forEach((object, index) => {
                object.rotation.y += 0.004 + index * 0.001;
                object.rotation.x += 0.002 + index * 0.0006;
            });

            const offsetX = this.mouse.x * 0.6;
            const offsetY = this.mouse.y * 0.4;
            this.objects[0].rotation.y += (offsetX - this.objects[0].rotation.y) * 0.02;
            this.objects[0].rotation.x += (offsetY - this.objects[0].rotation.x) * 0.02;
            this.camera.position.x += (offsetX * 0.8 - this.camera.position.x) * 0.04;
            this.camera.position.y += (offsetY * 0.5 - this.camera.position.y) * 0.04;
        }

        if (this.starField) {
            this.starField.rotation.y = elapsed * 0.02;
        }

        this.renderer.render(this.scene, this.camera);
        requestAnimationFrame(this.animate.bind(this));
    }
}

window.PortfolioScene = PortfolioScene;