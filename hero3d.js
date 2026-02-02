/**
 * 3D Hero Element - Abstract Node Network
 * Uses Three.js to create a subtle, floating geometric network
 */

class Hero3D {
  constructor() {
    this.container = document.getElementById('hero-canvas');
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.nodes = [];
    this.connections = [];
    this.mouse = { x: 0, y: 0 };
    this.targetRotation = { x: 0, y: 0 };
    this.currentRotation = { x: 0, y: 0 };

    // Performance settings
    this.isMobile = window.innerWidth < 768;
    this.nodeCount = this.isMobile ? 30 : 50;

    // Photo element for parallax
    this.photoFrame = null;

    this.init();
  }

  init() {
    if (!this.container) return;

    // Scene setup
    this.scene = new THREE.Scene();

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 15;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !this.isMobile // Disable antialiasing on mobile for performance
    });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap at 2x for performance
    this.container.appendChild(this.renderer.domElement);

    // Create the node network
    this.createNodeNetwork();

    // Event listeners
    this.setupEventListeners();

    // Start animation loop
    this.animate();
  }

  createNodeNetwork() {
    const geometry = new THREE.SphereGeometry(0.15, 16, 16);
    const material = new THREE.MeshBasicMaterial({
      color: 0x9d8fb8, // Warm muted violet
      transparent: true,
      opacity: 0.7
    });

    // Create nodes in a spherical distribution
    for (let i = 0; i < this.nodeCount; i++) {
      const node = new THREE.Mesh(geometry, material.clone());

      // Distribute nodes in 3D space
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 5 + Math.random() * 3;

      node.position.x = radius * Math.sin(phi) * Math.cos(theta);
      node.position.y = radius * Math.sin(phi) * Math.sin(theta);
      node.position.z = radius * Math.cos(phi);

      // Store original position for animation
      node.userData.originalPosition = node.position.clone();
      node.userData.velocity = {
        x: (Math.random() - 0.5) * 0.014,
        y: (Math.random() - 0.5) * 0.014,
        z: (Math.random() - 0.5) * 0.014
      };

      this.scene.add(node);
      this.nodes.push(node);
    }

    // Create connections between nearby nodes
    this.createConnections();
  }

  createConnections() {
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xb8a5d1, // Lighter warm violet
      transparent: true,
      opacity: 0.12
    });

    // Connect nodes that are close to each other
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const distance = this.nodes[i].position.distanceTo(this.nodes[j].position);

        // Only connect nodes within a certain distance
        if (distance < 4) {
          const points = [];
          points.push(this.nodes[i].position);
          points.push(this.nodes[j].position);

          const geometry = new THREE.BufferGeometry().setFromPoints(points);
          const line = new THREE.Line(geometry, lineMaterial);

          line.userData.nodeA = this.nodes[i];
          line.userData.nodeB = this.nodes[j];

          this.scene.add(line);
          this.connections.push(line);
        }
      }
    }
  }

  setupEventListeners() {
    // Get photo frame element
    this.photoFrame = document.querySelector('.hero-photo-frame');

    // Mouse move for parallax effect
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      // Calculate target rotation based on mouse position
      this.targetRotation.y = this.mouse.x * 0.3;
      this.targetRotation.x = this.mouse.y * 0.3;

      // Apply very subtle parallax to photo frame (no rotation)
      if (this.photoFrame) {
        const moveX = this.mouse.x * 3;
        const moveY = this.mouse.y * 3;
        this.photoFrame.style.transform = `translateX(${moveX}px) translateY(${moveY}px)`;
      }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
      if (!this.container) return;

      this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    });
  }

  updateConnections() {
    // Update connection positions to follow nodes
    this.connections.forEach(connection => {
      const positions = connection.geometry.attributes.position.array;
      const nodeA = connection.userData.nodeA;
      const nodeB = connection.userData.nodeB;

      positions[0] = nodeA.position.x;
      positions[1] = nodeA.position.y;
      positions[2] = nodeA.position.z;
      positions[3] = nodeB.position.x;
      positions[4] = nodeB.position.y;
      positions[5] = nodeB.position.z;

      connection.geometry.attributes.position.needsUpdate = true;
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // Smooth rotation interpolation (parallax effect)
    this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * 0.05;
    this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * 0.05;

    // Rotate the entire scene
    this.scene.rotation.x = this.currentRotation.x;
    this.scene.rotation.y = this.currentRotation.y;

    // Animate individual nodes (subtle floating)
    this.nodes.forEach(node => {
      node.position.x += node.userData.velocity.x;
      node.position.y += node.userData.velocity.y;
      node.position.z += node.userData.velocity.z;

      // Bounce back towards original position
      const dx = node.userData.originalPosition.x - node.position.x;
      const dy = node.userData.originalPosition.y - node.position.y;
      const dz = node.userData.originalPosition.z - node.position.z;

      node.userData.velocity.x += dx * 0.0001;
      node.userData.velocity.y += dy * 0.0001;
      node.userData.velocity.z += dz * 0.0001;

      // Apply damping
      node.userData.velocity.x *= 0.99;
      node.userData.velocity.y *= 0.99;
      node.userData.velocity.z *= 0.99;
    });

    // Update connections
    this.updateConnections();

    // Render the scene
    this.renderer.render(this.scene, this.camera);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Only initialize if Three.js is loaded
  if (typeof THREE !== 'undefined') {
    new Hero3D();
  } else {
    console.warn('Three.js not loaded - 3D hero element disabled');
  }
});
