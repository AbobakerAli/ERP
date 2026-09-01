import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import ModelZoomControls from "./ModelZoomControls";

function createWheelRingGeometry(outerRadius, innerRadius, thickness, segments = 224) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 5,
    curveSegments: segments,
  });

  geo.center();
  return geo;
}

function createAbrasiveTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;

  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#181818";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 18000; i++) {
    const shade = 30 + Math.random() * 95;
    const alpha = 0.18 + Math.random() * 0.55;

    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const size = Math.random() * 1.8 + 0.3;

    ctx.fillRect(x, y, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

function makeTextPlane(renderer, text, color, fontSize, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = color;
  ctx.font = `900 ${fontSize}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide,
  });

  const geo = new THREE.PlaneGeometry(width, height);
  const mesh = new THREE.Mesh(geo, mat);

  mesh.userData.texture = texture;
  mesh.userData.material = mat;
  mesh.userData.geometry = geo;

  return mesh;
}

export default function GrindingWheelModel() {
  const mountRef = useRef(null);
  const zoomControlsRef = useRef({
    zoomIn: () => {},
    zoomOut: () => {},
  });

  useEffect(() => {
    const mount = mountRef.current;
    const initialBounds = mount.getBoundingClientRect();
    const width = Math.max(initialBounds.width, mount.clientWidth, 1);
    const height = Math.max(initialBounds.height, mount.clientHeight, 1);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0.18, 5.45);
    const minCameraZ = 2.2;
    const maxCameraZ = 7;
    const setCameraZoom = (nextZ) => {
      camera.position.z = THREE.MathUtils.clamp(nextZ, minCameraZ, maxCameraZ);
      camera.updateProjectionMatrix();
    };
    zoomControlsRef.current = {
      zoomIn: () => setCameraZoom(camera.position.z - 0.55),
      zoomOut: () => setCameraZoom(camera.position.z + 0.55),
    };

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.width = "100%";
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));

    const key = new THREE.DirectionalLight(0xffffff, 2.35);
    key.position.set(4, 5, 6);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xffdadc, 1.15);
    fill.position.set(-3, -1, 4);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0x8fbaff, 1.7);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    const group = new THREE.Group();

    const abrasiveTexture = createAbrasiveTexture();

    const abrasiveMat = new THREE.MeshStandardMaterial({
      color: 0x464646,
      map: abrasiveTexture,
      bumpMap: abrasiveTexture,
      bumpScale: 0.045,
      metalness: 0.02,
      roughness: 0.92,
    });

    const labelWhite = new THREE.MeshStandardMaterial({
      color: 0xf3efe4,
      metalness: 0,
      roughness: 0.46,
    });

    const labelRed = new THREE.MeshStandardMaterial({
      color: 0xc8202f,
      metalness: 0,
      roughness: 0.35,
    });

    const boreMat = new THREE.MeshStandardMaterial({
      color: 0x242424,
      metalness: 0.45,
      roughness: 0.36,
    });

    // Main wheel with true through-hole
    const wheelGeo = createWheelRingGeometry(1.75, 0.58, 0.48);
    const wheel = new THREE.Mesh(wheelGeo, abrasiveMat);
    group.add(wheel);

    // Front white label ring
    const whiteRingGeo = new THREE.RingGeometry(0.68, 1.08, 224);
    const whiteRing = new THREE.Mesh(whiteRingGeo, labelWhite);
    whiteRing.position.z = 0.258;
    group.add(whiteRing);

    // Red outer label ring
    const redOuterGeo = new THREE.RingGeometry(1.08, 1.16, 224);
    const redOuter = new THREE.Mesh(redOuterGeo, labelRed);
    redOuter.position.z = 0.264;
    group.add(redOuter);

    // Red inner label ring
    const redInnerGeo = new THREE.RingGeometry(0.59, 0.67, 224);
    const redInner = new THREE.Mesh(redInnerGeo, labelRed);
    redInner.position.z = 0.266;
    group.add(redInner);

    // Dark bore wall
    const boreGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.54, 160, 1, true);
    const bore = new THREE.Mesh(boreGeo, boreMat);
    bore.rotation.x = Math.PI / 2;
    group.add(bore);

    // Bore lips
    const boreLipGeo = new THREE.TorusGeometry(0.58, 0.035, 16, 160);

    const boreLipFront = new THREE.Mesh(boreLipGeo, boreMat);
    boreLipFront.position.z = 0.27;
    group.add(boreLipFront);

    const boreLipBack = new THREE.Mesh(boreLipGeo, boreMat);
    boreLipBack.position.z = -0.27;
    group.add(boreLipBack);

    const outerLipGeo = new THREE.TorusGeometry(1.75, 0.025, 16, 224);

    const outerLipFront = new THREE.Mesh(outerLipGeo, boreMat);
    outerLipFront.position.z = 0.255;
    group.add(outerLipFront);

    const outerLipBack = new THREE.Mesh(outerLipGeo, boreMat);
    outerLipBack.position.z = -0.255;
    group.add(outerLipBack);

    // Extra grit particles on abrasive face
    const gritMat = new THREE.PointsMaterial({
      color: 0x8a8a8a,
      size: 0.006,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });

    const gritGeo = new THREE.BufferGeometry();
    const gritPositions = [];
    const gritCount = 2600;

    for (let i = 0; i < gritCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.18 + Math.random() * 0.53;

      gritPositions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0.282 + Math.random() * 0.016
      );
    }

    gritGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(gritPositions, 3)
    );

    const grit = new THREE.Points(gritGeo, gritMat);
    group.add(grit);

    // Back face subtle grit too
    const backGritGeo = new THREE.BufferGeometry();
    const backGritPositions = [];

    for (let i = 0; i < 1000; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.18 + Math.random() * 0.53;

      backGritPositions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        -0.282 - Math.random() * 0.012
      );
    }

    backGritGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(backGritPositions, 3)
    );

    const backGrit = new THREE.Points(backGritGeo, gritMat);
    group.add(backGrit);

    // Label text placed on the white label ring
    const everReadyText = makeTextPlane(
      renderer,
      "EverReady",
      "#1d4f9a",
      96,
      0.72,
      0.18
    );
    everReadyText.position.set(0, 0.87, 0.286);
    group.add(everReadyText);

    const wheelText = makeTextPlane(
      renderer,
      "CENTERLESS",
      "#222222",
      56,
      0.72,
      0.13
    );
    wheelText.position.set(0, 0.67, 0.287);
    group.add(wheelText);

    const specText = makeTextPlane(
      renderer,
      "8 x 1 x 3",
      "#222222",
      46,
      0.42,
      0.11
    );
    specText.position.set(-0.36, -0.72, 0.288);
    group.add(specText);

    const rpmText = makeTextPlane(
      renderer,
      "MAX RPM",
      "#222222",
      42,
      0.42,
      0.1
    );
    rpmText.position.set(0.38, -0.72, 0.288);
    group.add(rpmText);

    // Bring full wheel into frame
    group.scale.set(0.94, 0.94, 0.94);
    group.rotation.x = -0.72;
    group.rotation.z = -0.15;
    scene.add(group);

    // Auto-spin until user moves it
    let isDragging = false;
    let hasUserMoved = false;
    let previousX = 0;
    let previousY = 0;

    const handleMouseDown = (e) => {
      isDragging = true;
      hasUserMoved = true;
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
      hasUserMoved = true;
      setCameraZoom(camera.position.z + e.deltaY * 0.003);
    };

    mount.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    mount.addEventListener("mousemove", handleMouseMove);
    mount.addEventListener("wheel", handleWheel, { passive: false });

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (!hasUserMoved) {
        group.rotation.z += 0.006;
      }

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

      wheelGeo.dispose();
      whiteRingGeo.dispose();
      redOuterGeo.dispose();
      redInnerGeo.dispose();
      boreGeo.dispose();
      boreLipGeo.dispose();
      outerLipGeo.dispose();
      gritGeo.dispose();
      backGritGeo.dispose();

      abrasiveMat.dispose();
      labelWhite.dispose();
      labelRed.dispose();
      boreMat.dispose();
      gritMat.dispose();
      abrasiveTexture.dispose();

      [everReadyText, wheelText, specText, rpmText].forEach((mesh) => {
        mesh.userData.geometry.dispose();
        mesh.userData.material.dispose();
        mesh.userData.texture.dispose();
      });
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-4 bottom-4 top-20">
        <div
          ref={mountRef}
          className="h-full w-full cursor-grab rounded-[1.5rem] active:cursor-grabbing"
        />
      </div>
      <ModelZoomControls
        onZoomIn={() => zoomControlsRef.current.zoomIn()}
        onZoomOut={() => zoomControlsRef.current.zoomOut()}
      />
    </div>
  );
}
