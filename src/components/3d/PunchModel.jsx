import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import ModelZoomControls from "./ModelZoomControls";

export default function MedicalPinModel() {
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
    camera.position.set(0, 0.8, 7);
    const minCameraZ = 2.8;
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
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));

    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(4, 5, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x9fc5ff, 1.2);
    rim.position.set(-4, 2, -4);
    scene.add(rim);

    const group = new THREE.Group();

    const stainless = new THREE.MeshStandardMaterial({
      color: 0xd8d8d2,
      metalness: 1,
      roughness: 0.18,
    });

    const polished = new THREE.MeshStandardMaterial({
      color: 0xf1f1ea,
      metalness: 1,
      roughness: 0.09,
    });

    const darkGroove = new THREE.MeshStandardMaterial({
      color: 0x1b1b1b,
      metalness: 0.6,
      roughness: 0.45,
    });

    // Main body
    const bodyGeo = new THREE.CylinderGeometry(0.09, 0.09, 4.1, 128);
    const body = new THREE.Mesh(bodyGeo, stainless);
    body.position.y = -0.1;
    group.add(body);

    // Rear threaded section base
    const threadCoreGeo = new THREE.CylinderGeometry(0.108, 0.108, 0.7, 128);
    const threadCore = new THREE.Mesh(threadCoreGeo, stainless);
    threadCore.position.y = 2.05;
    group.add(threadCore);

    // Engraved thread grooves — dark recessed spiral visual
    const grooveGeos = [];
    const grooveMeshes = [];

    const createGroove = (offset = 0) => {
      const points = [];
      const turns = 6.5;
      const radius = 0.1095;
      const startY = 1.72;
      const heightY = 0.62;

      for (let i = 0; i <= 420; i++) {
        const t = i / 420;
        const angle = t * turns * Math.PI * 2 + offset;
        const y = startY + t * heightY;

        points.push(
          new THREE.Vector3(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
          )
        );
      }

      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.TubeGeometry(curve, 420, 0.0022, 6, false);
      const mesh = new THREE.Mesh(geo, darkGroove);

      grooveGeos.push(geo);
      grooveMeshes.push(mesh);
      group.add(mesh);
    };

    createGroove(0);

    // Thread end bands, recessed-looking
    const endBandGeo = new THREE.TorusGeometry(0.109, 0.003, 8, 128);

    const bandA = new THREE.Mesh(endBandGeo, darkGroove);
    bandA.rotation.x = Math.PI / 2;
    bandA.position.y = 1.72;
    group.add(bandA);

    const bandB = new THREE.Mesh(endBandGeo, darkGroove);
    bandB.rotation.x = Math.PI / 2;
    bandB.position.y = 2.34;
    group.add(bandB);

    // Front reduced medical needle section
    const microBodyGeo = new THREE.CylinderGeometry(0.043, 0.043, 0.68, 128);
    const microBody = new THREE.Mesh(microBodyGeo, polished);
    microBody.position.y = -2.43;
    group.add(microBody);

    // Shoulder ring at transition
    const shoulderRingGeo = new THREE.TorusGeometry(0.09, 0.003, 8, 128);
    const shoulderRing = new THREE.Mesh(shoulderRingGeo, darkGroove);
    shoulderRing.rotation.x = Math.PI / 2;
    shoulderRing.position.y = -2.08;
    group.add(shoulderRing);

    // Angled ground face — not a cone
    const faceGeo = new THREE.CircleGeometry(0.043, 96);
    const face = new THREE.Mesh(faceGeo, polished);
    face.position.set(0, -2.78, 0.012);
    face.rotation.x = Math.PI / 2;
    face.rotation.z = THREE.MathUtils.degToRad(10);
    face.scale.set(1, 0.42, 1);
    group.add(face);

    // Small edge radius / rounded nose
    const noseGeo = new THREE.SphereGeometry(0.012, 48, 24);
    const nose = new THREE.Mesh(noseGeo, polished);
    nose.position.set(0, -2.805, 0.025);
    nose.scale.set(1, 0.45, 1);
    group.add(nose);

    // Subtle lengthwise highlight
    const stripeGeo = new THREE.BoxGeometry(0.006, 3.4, 0.01);
    const stripe = new THREE.Mesh(stripeGeo, polished);
    stripe.position.set(0.091, -0.25, 0);
    group.add(stripe);

    group.rotation.x = 0.25;
    group.rotation.z = -0.32;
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

      group.rotation.y += deltaX * 0.002;
      group.rotation.x += deltaY * 0.002;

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

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }

      renderer.dispose();

      bodyGeo.dispose();
      threadCoreGeo.dispose();
      grooveGeos.forEach((geo) => geo.dispose());
      endBandGeo.dispose();
      microBodyGeo.dispose();
      shoulderRingGeo.dispose();
      faceGeo.dispose();
      noseGeo.dispose();
      stripeGeo.dispose();

      stainless.dispose();
      polished.dispose();
      darkGroove.dispose();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-4 bottom-4 top-20">
        <div ref={mountRef} className="h-full w-full cursor-grab rounded-[1.5rem] active:cursor-grabbing" />
      </div>
      <ModelZoomControls
        onZoomIn={() => zoomControlsRef.current.zoomIn()}
        onZoomOut={() => zoomControlsRef.current.zoomOut()}
      />
    </div>
  );
}
