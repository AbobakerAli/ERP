import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import helvetikerBold from "three/examples/fonts/helvetiker_bold.typeface.json";
import ModelZoomControls from "./ModelZoomControls";

const everReadyFont = new FontLoader().parse(helvetikerBold);

export default function EverReadyPinModel({ frame = "default" }) {
  const mountRef = useRef(null);
  const zoomControlsRef = useRef({
    zoomIn: () => {},
    zoomOut: () => {},
  });

  useEffect(() => {
    const mount = mountRef.current;
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 7);
    const minCameraZ = 3.2;
    const maxCameraZ = 9.5;
    const setCameraZoom = (nextZ) => {
      camera.position.z = THREE.MathUtils.clamp(nextZ, minCameraZ, maxCameraZ);
      camera.updateProjectionMatrix();
    };
    zoomControlsRef.current = {
      zoomIn: () => setCameraZoom(camera.position.z - 0.7),
      zoomOut: () => setCameraZoom(camera.position.z + 0.7),
    };

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const hemi = new THREE.HemisphereLight(0xf8fbff, 0x492125, 1.5);
    hemi.position.set(0, 5, 0);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.8);
    key.position.set(4, 5, 6);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xffe2e4, 1.8);
    fill.position.set(-5, 2, 4);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0x8fbaff, 1.7);
    rim.position.set(-4, 2, -5);
    scene.add(rim);

    const kick = new THREE.PointLight(0xffffff, 1.6, 18);
    kick.position.set(0, -1, 5);
    scene.add(kick);

    const group = new THREE.Group();

    const steel = new THREE.MeshStandardMaterial({
      color: 0xd6d6d2,
      metalness: 1.0,
      roughness: 0.16,
    });

    const darkSteel = new THREE.MeshStandardMaterial({
      color: 0x9c9c96,
      metalness: 1.0,
      roughness: 0.24,
    });

    const highlight = new THREE.MeshStandardMaterial({
      color: 0xc0c0c0,
      metalness: 1.0,
      roughness: 0.18,
    });

    const shaftGeo = new THREE.CylinderGeometry(0.28, 0.28, 4.2, 96);
    const shaft = new THREE.Mesh(shaftGeo, steel);
    shaft.position.y = 0;
    group.add(shaft);

    const headGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.38, 96);
    const head = new THREE.Mesh(headGeo, steel);
    head.position.y = 2.25;
    group.add(head);

    const shoulderGeo = new THREE.CylinderGeometry(0.33, 0.28, 0.18, 96);
    const shoulder = new THREE.Mesh(shoulderGeo, darkSteel);
    shoulder.position.y = 1.98;
    group.add(shoulder);

    const flatGeo = new THREE.BoxGeometry(0.025, 3.5, 0.18);

    const flat1 = new THREE.Mesh(flatGeo, highlight);
    flat1.position.set(0.28, 0.08, 0);
    group.add(flat1);

    const flat2 = new THREE.Mesh(flatGeo, highlight);
    flat2.position.set(-0.28, 0.08, 0);
    group.add(flat2);

    const neckGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.45, 96);
    const neck = new THREE.Mesh(neckGeo, steel);
    neck.position.y = -2.28;
    group.add(neck);

    const tipGeo = new THREE.SphereGeometry(0.13, 64, 32);
    const tip = new THREE.Mesh(tipGeo, steel);
    tip.position.y = -2.53;
    tip.scale.y = 0.95;
    group.add(tip);

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc0c0c0,
      metalness: 1.0,
      roughness: 0.18,
    });

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.285, 0.008, 12, 96),
      ringMat
    );
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = 1.87;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.006, 12, 96),
      ringMat
    );
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = -2.05;
    group.add(ring2);

    const textGeo = new TextGeometry("EverReady", {
      font: everReadyFont,
      size: 0.10,
      depth: 0.008,
      curveSegments: 16,
      bevelEnabled: true,
      bevelThickness: 0.001,
      bevelSize: 0.001,
      bevelSegments: 2,
    });

    textGeo.computeBoundingBox();

    const textWidth = textGeo.boundingBox.max.x - textGeo.boundingBox.min.x;
    const textMat = new THREE.MeshStandardMaterial({
      color: 0x6f6f6a,
      metalness: 1.0,
      roughness: 0.42,
    });
    const textMesh = new THREE.Mesh(textGeo, textMat);

    textMesh.position.set(-textWidth / 2, 2.462, 0.07);
    textMesh.rotation.x = -Math.PI / 2;
    group.add(textMesh);

    group.rotation.x = 0.25;
    group.rotation.z = -0.35;
    scene.add(group);

    // Manual drag control
    let isDragging = false;
    let previousX = 0;
    let previousY = 0;

    const handleMouseDown = (e) => {
      isDragging = true;
      previousX = e.clientX;
      previousY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;

      const deltaX = e.clientX - previousX;
      const deltaY = e.clientY - previousY;

      group.rotation.y += deltaX * 0.01;
      group.rotation.x += deltaY * 0.01;

      previousX = e.clientX;
      previousY = e.clientY;
    };

    const handleWheel = (e) => {
      e.preventDefault();
      setCameraZoom(camera.position.z + e.deltaY * 0.004);
    };

    mount.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    mount.addEventListener("mousemove", handleMouseMove);
    mount.addEventListener("wheel", handleWheel, { passive: false });

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);

      window.removeEventListener("resize", handleResize);
      mount.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      mount.removeEventListener("mousemove", handleMouseMove);
      mount.removeEventListener("wheel", handleWheel);
      zoomControlsRef.current = {
        zoomIn: () => {},
        zoomOut: () => {},
      };

      mount.removeChild(renderer.domElement);
      renderer.dispose();

      shaftGeo.dispose();
      headGeo.dispose();
      shoulderGeo.dispose();
      flatGeo.dispose();
      neckGeo.dispose();
      tipGeo.dispose();

      steel.dispose();
      darkSteel.dispose();
      highlight.dispose();
      ringMat.dispose();

      textGeo.dispose();
      textMat.dispose();
    };
  }, []);

  const mountClassName = frame === "hero"
    ? "absolute inset-x-5 bottom-32 top-24"
    : "absolute inset-x-4 bottom-4 top-16";

  return (
    <div className="relative h-full w-full">
      <div className={mountClassName}>
        <div ref={mountRef} className="h-full w-full rounded-[1.5rem]" />
      </div>
      <ModelZoomControls
        onZoomIn={() => zoomControlsRef.current.zoomIn()}
        onZoomOut={() => zoomControlsRef.current.zoomOut()}
      />
    </div>
  );
}
