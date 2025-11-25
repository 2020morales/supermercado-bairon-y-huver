// Basic Three.js Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f0f0);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 500, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

// Initialize Map
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("map3d");
    if (container) {
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);
        initMap();
        animate();
    }
});

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

function initMap() {
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    scene.add(dirLight);

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(60, 60);
    const floorMaterial = new THREE.MeshStandardMaterial({ color: 0xeeeeee });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // Aisles Configuration
    const aisles = [
        { name: "Entrance", x: 0, z: 25, color: 0xaaaaaa, w: 10, d: 5 },
        { name: "Checkout", x: 15, z: 20, color: 0x3b82f6, w: 8, d: 4 }, // Blue
        { name: "Fast Checkout (<10)", x: 25, z: 20, color: 0xff0000, w: 6, d: 4 }, // Red for Fast
        { name: "Vegetables", x: -15, z: 10, color: 0x22c55e, w: 4, d: 15 }, // Green
        { name: "Fruits", x: -8, z: 10, color: 0x84cc16, w: 4, d: 15 }, // Lime
        { name: "Meats", x: -15, z: -10, color: 0xef4444, w: 4, d: 15 }, // Red
        { name: "Dairy", x: -8, z: -10, color: 0xfef08a, w: 4, d: 15 }, // Yellow
        { name: "Snacks", x: 5, z: 0, color: 0xf97316, w: 4, d: 20 }, // Orange
        { name: "Drinks", x: 12, z: 0, color: 0x06b6d4, w: 4, d: 20 }, // Cyan
        { name: "Cleaning", x: 19, z: 0, color: 0xa855f7, w: 4, d: 20 }, // Purple
        { name: "Pets", x: 26, z: 0, color: 0xeab308, w: 4, d: 20 }, // Gold
        { name: "Warehouse", x: 0, z: -25, color: 0x4b5563, w: 30, d: 5 } // Gray
    ];

    // Underground Parking
    const parkingGeometry = new THREE.BoxGeometry(60, 1, 60);
    const parkingMaterial = new THREE.MeshStandardMaterial({ color: 0x333333, transparent: true, opacity: 0.8 });
    const parking = new THREE.Mesh(parkingGeometry, parkingMaterial);
    parking.position.set(0, -5, 0); // Below floor
    scene.add(parking);

    const parkingLabel = createTextLabel("Underground Parking");
    parkingLabel.position.set(0, -2, 0);
    scene.add(parkingLabel);

    aisles.forEach(aisle => {
        // Create Aisle Box
        const geometry = new THREE.BoxGeometry(aisle.w, 3, aisle.d);
        const material = new THREE.MeshStandardMaterial({ color: aisle.color });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(aisle.x, 1.5, aisle.z);
        scene.add(cube);

        // Add Label
        const label = createTextLabel(aisle.name);
        label.position.set(aisle.x, 4.5, aisle.z);
        scene.add(label);
    });

    camera.position.set(0, 40, 50);
    camera.lookAt(0, 0, 0);
}

function createTextLabel(text) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 256;
    canvas.height = 64;

    context.fillStyle = "rgba(255, 255, 255, 0.8)";
    context.fillRect(0, 0, 256, 64);

    context.font = "Bold 32px Arial";
    context.fillStyle = "black";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text, 128, 32);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(8, 2, 1);
    return sprite;
}

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
