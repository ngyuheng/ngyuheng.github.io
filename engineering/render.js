import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export function render(htmlObject, glbPath) {
    if (!(htmlObject instanceof HTMLElement)) {
        throw new TypeError('Expected an HTML element to render into.');
    }
    if (typeof glbPath !== 'string' || glbPath.length === 0) {
        throw new TypeError('Expected a non-empty path to a GLB file.');
    }

    const bounds = htmlObject.getBoundingClientRect();
    const width = Math.max(bounds.width, 1);
    const height = Math.max(bounds.height, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    htmlObject.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = true;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 2));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2);
    keyLight.position.set(5, 10, 7);
    scene.add(keyLight);

    const loader = new GLTFLoader();
    loader.load(
        glbPath,
        (gltf) => {
            const model = gltf.scene;
            scene.add(model);

            const modelBounds = new THREE.Box3().setFromObject(model);
            const sphere = modelBounds.getBoundingSphere(new THREE.Sphere());
            const radius = Math.max(sphere.radius, 0.01);
            const verticalFov = THREE.MathUtils.degToRad(camera.fov);
            const horizontalFov = 2 * Math.atan(
                Math.tan(verticalFov / 2) * camera.aspect
            );
            const limitingFov = Math.min(verticalFov, horizontalFov);
            const distance = radius / Math.sin(limitingFov / 2) * 1.15;

            controls.target.copy(sphere.center);
            camera.position.copy(sphere.center).add(
                new THREE.Vector3(1, 0.7, 1).normalize().multiplyScalar(distance)
            );
            camera.near = Math.max(radius / 1000, 0.001);
            camera.far = distance + radius * 100;
            camera.updateProjectionMatrix();
            controls.minDistance = radius * 0.1;
            controls.maxDistance = distance * 10;
            controls.update();
        },
        undefined,
        (error) => {
            console.error(`Failed to load 3D model from ${glbPath}`, error);
        }
    );

    let animationFrame;
    function animate() {
        animationFrame = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    let resizeObserver;
    function resize() {
        const elementBounds = htmlObject.getBoundingClientRect();
        if (elementBounds.width === 0 || elementBounds.height === 0) {
            return;
        }

        camera.aspect = elementBounds.width / elementBounds.height;
        camera.updateProjectionMatrix();
        renderer.setSize(elementBounds.width, elementBounds.height);
    }

    if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(htmlObject);
    } else {
        window.addEventListener('resize', resize);
    }

    return () => {
        cancelAnimationFrame(animationFrame);
        if (resizeObserver) {
            resizeObserver.disconnect();
        } else {
            window.removeEventListener('resize', resize);
        }
        controls.dispose();
        renderer.dispose();
        renderer.domElement.remove();
    };
}
