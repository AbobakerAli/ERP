// import React, { useEffect, useRef } from "react";
// import * as THREE from "three";

// function createWheelRingGeometry(outerRadius, innerRadius, thickness, segments = 224) {
//   const shape = new THREE.Shape();
//   shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);

//   const hole = new THREE.Path();
//   hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
//   shape.holes.push(hole);

//   const geo = new THREE.ExtrudeGeometry(shape, {
//     depth: thickness,
//     bevelEnabled: true,
//     bevelThickness: 0.025,
//     bevelSize: 0.025,
//     bevelSegments: 5,
//     curveSegments: segments,
//   });

//   geo.center();
//   return geo;
// }

// function createAbrasiveTexture() {
//   const canvas = document.createElement("canvas");
//   canvas.width = 512;
//   canvas.height = 512;

//   const ctx = canvas.getContext("2d");

//   ctx.fillStyle = "#181818";
//   ctx.fillRect(0, 0, canvas.width, canvas.height);

//   for (let i = 0; i < 18000; i++) {
//     const shade = 30 + Math.random() * 95;
//     const alpha = 0.18 + Math.random() * 0.55;

//     ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;

//     const x = Math.random() * canvas.width;
//     const y = Math.random() * canvas.height;
//     const size = Math.random() * 1.8 + 0.3;

//     ctx.fillRect(x, y, size, size);
//   }

//   const texture = new THREE.CanvasTexture(canvas);
//   texture.wrapS = THREE.RepeatWrapping;
//   texture.wrapT = THREE.RepeatWrapping;
//   texture.repeat.set(3, 3);
//   texture.colorSpace = THREE.SRGBColorSpace;

//   return texture;
// }

// function makeTextPlane(renderer, text, color, fontSize, width, height) {
//   const canvas = document.createElement("canvas");
//   canvas.width = 1024;
//   canvas.height = 256;

//   const ctx = canvas.getContext("2d");
//   ctx.clearRect(0, 0, canvas.width, canvas.height);

//   ctx.fillStyle = color;
//   ctx.font = `900 ${fontSize}px Arial`;
//   ctx.textAlign = "center";
//   ctx.textBaseline = "middle";
//   ctx.fillText(text, canvas.width / 2, canvas.height / 2);

//   const texture = new THREE.CanvasTexture(canvas);
//   texture.colorSpace = THREE.SRGBColorSpace;
//   texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

//   const mat = new THREE.MeshBasicMaterial({
//     map: texture,
//     transparent: true,
//     side: THREE.DoubleSide,
//   });

//   const geo = new THREE.PlaneGeometry(width, height);
//   const mesh = new THREE.Mesh(geo, mat);

//   mesh.userData.texture = texture;
//   mesh.userData.material = mat;
//   mesh.userData.geometry = geo;

//   return mesh;
// }

// export default function GrindingWheelModel() {
//   const mountRef = useRef(null);

//   useEffect(() => {
//     const mount = mountRef.current;
//     const width = mount.clientWidth;
//     const height = mount.clientHeight;

//     const scene = new THREE.Scene();

//     const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
//     camera.position.set(0, 0.2, 6.2);

//     const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//     renderer.setSize(width, height);
//     renderer.setPixelRatio(window.devicePixelRatio);
//     renderer.outputColorSpace = THREE.SRGBColorSpace;
//     mount.appendChild(renderer.domElement);

//     scene.add(new THREE.AmbientLight(0xffffff, 0.72));

//     const key = new THREE.DirectionalLight(0xffffff, 1.9);
//     key.position.set(4, 5, 6);
//     scene.add(key);

//     const rim = new THREE.DirectionalLight(0x8fbaff, 1.2);
//     rim.position.set(-5, 3, -4);
//     scene.add(rim);

//     const group = new THREE.Group();

//     const abrasiveTexture = createAbrasiveTexture();

//     const abrasiveMat = new THREE.MeshStandardMaterial({
//       color: 0x2a2a2a,
//       map: abrasiveTexture,
//       bumpMap: abrasiveTexture,
//       bumpScale: 0.06,
//       metalness: 0.02,
//       roughness: 0.98,
//     });

//     const labelWhite = new THREE.MeshStandardMaterial({
//       color: 0xf3efe4,
//       metalness: 0,
//       roughness: 0.46,
//     });

//     const labelRed = new THREE.MeshStandardMaterial({
//       color: 0xc8202f,
//       metalness: 0,
//       roughness: 0.35,
//     });

//     const boreMat = new THREE.MeshStandardMaterial({
//       color: 0x242424,
//       metalness: 0.45,
//       roughness: 0.36,
//     });

//     // Main wheel with true through-hole
//     const wheelGeo = createWheelRingGeometry(1.75, 0.58, 0.48);
//     const wheel = new THREE.Mesh(wheelGeo, abrasiveMat);
//     group.add(wheel);

//     // Front white label ring
//     const whiteRingGeo = new THREE.RingGeometry(0.68, 1.08, 224);
//     const whiteRing = new THREE.Mesh(whiteRingGeo, labelWhite);
//     whiteRing.position.z = 0.258;
//     group.add(whiteRing);

//     // Red outer label ring
//     const redOuterGeo = new THREE.RingGeometry(1.08, 1.16, 224);
//     const redOuter = new THREE.Mesh(redOuterGeo, labelRed);
//     redOuter.position.z = 0.264;
//     group.add(redOuter);

//     // Red inner label ring
//     const redInnerGeo = new THREE.RingGeometry(0.59, 0.67, 224);
//     const redInner = new THREE.Mesh(redInnerGeo, labelRed);
//     redInner.position.z = 0.266;
//     group.add(redInner);

//     // Dark bore wall
//     const boreGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.54, 160, 1, true);
//     const bore = new THREE.Mesh(boreGeo, boreMat);
//     bore.rotation.x = Math.PI / 2;
//     group.add(bore);

//     // Bore lips
//     const boreLipGeo = new THREE.TorusGeometry(0.58, 0.035, 16, 160);

//     const boreLipFront = new THREE.Mesh(boreLipGeo, boreMat);
//     boreLipFront.position.z = 0.27;
//     group.add(boreLipFront);

//     const boreLipBack = new THREE.Mesh(boreLipGeo, boreMat);
//     boreLipBack.position.z = -0.27;
//     group.add(boreLipBack);

//     // Extra grit particles on abrasive face
//     const gritMat = new THREE.PointsMaterial({
//       color: 0x8a8a8a,
//       size: 0.006,
//       transparent: true,
//       opacity: 0.6,
//       depthWrite: false,
//     });

//     const gritGeo = new THREE.BufferGeometry();
//     const gritPositions = [];
//     const gritCount = 2600;

//     for (let i = 0; i < gritCount; i++) {
//       const angle = Math.random() * Math.PI * 2;
//       const radius = 1.18 + Math.random() * 0.53;

//       gritPositions.push(
//         Math.cos(angle) * radius,
//         Math.sin(angle) * radius,
//         0.282 + Math.random() * 0.016
//       );
//     }

//     gritGeo.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(gritPositions, 3)
//     );

//     const grit = new THREE.Points(gritGeo, gritMat);
//     group.add(grit);

//     // Back face subtle grit too
//     const backGritGeo = new THREE.BufferGeometry();
//     const backGritPositions = [];

//     for (let i = 0; i < 1000; i++) {
//       const angle = Math.random() * Math.PI * 2;
//       const radius = 1.18 + Math.random() * 0.53;

//       backGritPositions.push(
//         Math.cos(angle) * radius,
//         Math.sin(angle) * radius,
//         -0.282 - Math.random() * 0.012
//       );
//     }

//     backGritGeo.setAttribute(
//       "position",
//       new THREE.Float32BufferAttribute(backGritPositions, 3)
//     );

//     const backGrit = new THREE.Points(backGritGeo, gritMat);
//     group.add(backGrit);

//     // Label text placed on the white label ring
//     const everReadyText = makeTextPlane(
//       renderer,
//       "EverReady",
//       "#1d4f9a",
//       96,
//       0.72,
//       0.18
//     );
//     everReadyText.position.set(0, 0.87, 0.286);
//     group.add(everReadyText);

//     const wheelText = makeTextPlane(
//       renderer,
//       "CENTERLESS",
//       "#222222",
//       56,
//       0.72,
//       0.13
//     );
//     wheelText.position.set(0, 0.67, 0.287);
//     group.add(wheelText);

//     const specText = makeTextPlane(
//       renderer,
//       "8 x 1 x 3",
//       "#222222",
//       46,
//       0.42,
//       0.11
//     );
//     specText.position.set(-0.36, -0.72, 0.288);
//     group.add(specText);

//     const rpmText = makeTextPlane(
//       renderer,
//       "MAX RPM",
//       "#222222",
//       42,
//       0.42,
//       0.1
//     );
//     rpmText.position.set(0.38, -0.72, 0.288);
//     group.add(rpmText);

//     // Bring full wheel into frame
//     group.scale.set(0.82, 0.82, 0.82);
//     group.rotation.x = -0.72;
//     group.rotation.z = -0.15;
//     scene.add(group);

//     // Auto-spin until user moves it
//     let isDragging = false;
//     let hasUserMoved = false;
//     let previousX = 0;
//     let previousY = 0;

//     const handleMouseDown = (e) => {
//       isDragging = true;
//       hasUserMoved = true;
//       previousX = e.clientX;
//       previousY = e.clientY;
//     };

//     const handleMouseUp = () => {
//       isDragging = false;
//     };

//     const handleMouseMove = (e) => {
//       if (!isDragging) return;

//       const deltaX = e.clientX - previousX;
//       const deltaY = e.clientY - previousY;

//       group.rotation.y += deltaX * 0.002;
//       group.rotation.x += deltaY * 0.002;

//       previousX = e.clientX;
//       previousY = e.clientY;
//     };

//     mount.addEventListener("mousedown", handleMouseDown);
//     window.addEventListener("mouseup", handleMouseUp);
//     mount.addEventListener("mousemove", handleMouseMove);

//     let animId;
//     const animate = () => {
//       animId = requestAnimationFrame(animate);

//       if (!hasUserMoved) {
//         group.rotation.z += 0.006;
//       }

//       renderer.render(scene, camera);
//     };

//     animate();

//     const handleResize = () => {
//       const w = mount.clientWidth;
//       const h = mount.clientHeight;

//       camera.aspect = w / h;
//       camera.updateProjectionMatrix();

//       renderer.setSize(w, h);
//     };

//     window.addEventListener("resize", handleResize);

//     return () => {
//       cancelAnimationFrame(animId);

//       window.removeEventListener("resize", handleResize);
//       mount.removeEventListener("mousedown", handleMouseDown);
//       window.removeEventListener("mouseup", handleMouseUp);
//       mount.removeEventListener("mousemove", handleMouseMove);

//       if (mount.contains(renderer.domElement)) {
//         mount.removeChild(renderer.domElement);
//       }

//       renderer.dispose();

//       wheelGeo.dispose();
//       whiteRingGeo.dispose();
//       redOuterGeo.dispose();
//       redInnerGeo.dispose();
//       boreGeo.dispose();
//       boreLipGeo.dispose();
//       gritGeo.dispose();
//       backGritGeo.dispose();

//       abrasiveMat.dispose();
//       labelWhite.dispose();
//       labelRed.dispose();
//       boreMat.dispose();
//       gritMat.dispose();
//       abrasiveTexture.dispose();

//       [everReadyText, wheelText, specText, rpmText].forEach((mesh) => {
//         mesh.userData.geometry.dispose();
//         mesh.userData.material.dispose();
//         mesh.userData.texture.dispose();
//       });
//     };
//   }, []);

//   return (
//     <div className="relative w-full h-full">
//       <div
//         ref={mountRef}
//         className="w-full h-full cursor-grab active:cursor-grabbing"
//       />

//       <div className="absolute bottom-3 left-0 right-0 text-center">
//         <span className="text-xs text-slate-400 tracking-widest uppercase">
//           Centerless Grinding Wheel
//         </span>
//       </div>

//       <div className="absolute top-3 left-3 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-widest text-slate-300">
//         Abrasive Tooling
//       </div>
//     </div>
//   );
// }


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
    bevelSize: 0.02,
    bevelThickness: 0.02,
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

  for (let i = 0; i < 16000; i++) {
    const shade = 45 + Math.random() * 85;
    const alpha = 0.18 + Math.random() * 0.45;

    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;
    ctx.fillRect(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      Math.random() * 1.5 + 0.25,
      Math.random() * 1.5 + 0.25
    );
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.2, 2.2);
  tex.colorSpace = THREE.SRGBColorSpace;

  return tex;
}

export default function CenterlessGrindingSetupModel() {
  const mountRef = useRef(null);
  const zoomControlsRef = useRef({
    zoomIn: () => {},
    zoomOut: () => {},
  });

  useEffect(() => {
    const mount = mountRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.18, 6.6);
    const minCameraZ = 2.8;
    const maxCameraZ = 8.5;
    const setCameraZoom = (nextZ) => {
      camera.position.z = THREE.MathUtils.clamp(nextZ, minCameraZ, maxCameraZ);
      camera.updateProjectionMatrix();
    };
    zoomControlsRef.current = {
      zoomIn: () => setCameraZoom(camera.position.z - 0.65),
      zoomOut: () => setCameraZoom(camera.position.z + 0.65),
    };

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));

    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(4, 5, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x8fbaff, 1.25);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    const group = new THREE.Group();

    const abrasiveTex = createAbrasiveTexture();

    const grindSideMat = new THREE.MeshStandardMaterial({
      color: 0x242424,
      map: abrasiveTex,
      bumpMap: abrasiveTex,
      bumpScale: 0.055,
      metalness: 0.02,
      roughness: 0.98,
    });

    const grindFaceMat = new THREE.MeshStandardMaterial({
      color: 0x1f1f1f,
      metalness: 0.02,
      roughness: 0.96,
    });

    const regMat = new THREE.MeshStandardMaterial({
      color: 0x6d6d66,
      map: abrasiveTex,
      bumpMap: abrasiveTex,
      bumpScale: 0.04,
      metalness: 0.08,
      roughness: 0.94,
    });

    const steel = new THREE.MeshStandardMaterial({
      color: 0xdededa,
      metalness: 1,
      roughness: 0.12,
    });

    const restMat = new THREE.MeshStandardMaterial({
      color: 0x555550,
      metalness: 0.7,
      roughness: 0.35,
    });

    const red = new THREE.MeshStandardMaterial({
      color: 0xc8202f,
      roughness: 0.35,
    });

    const white = new THREE.MeshStandardMaterial({
      color: 0xf3efe4,
      roughness: 0.42,
    });

    const blue = new THREE.MeshStandardMaterial({
      color: 0x1d4f9a,
      roughness: 0.34,
    });

    // Tuned positions
    const grindingX = -1.20;
    const regulatingX = 0.55;
    const workX = -0.12;
    const centerY = 0.12;

    // Main scene position
    group.position.set(0, -0.02, 0);
    group.scale.set(0.95, 0.95, 0.95);
    group.rotation.x = -0.34;
    scene.add(group);

    // Grinding wheel assembly
    const grindingWheelGroup = new THREE.Group();
    grindingWheelGroup.position.set(grindingX, centerY, 0);
    group.add(grindingWheelGroup);

    const gwGeo = createWheelRingGeometry(0.96, 0.27, 0.36);
    const grindingWheel = new THREE.Mesh(gwGeo, [
      grindSideMat,
      grindFaceMat,
      grindFaceMat,
    ]);
    grindingWheel.position.set(0, 0, 0);
    grindingWheelGroup.add(grindingWheel);

    // Grit particles only on abrasive area
    const gritGeo = new THREE.BufferGeometry();
    const gritPositions = [];
    const gritCount = 1400;

    for (let i = 0; i < gritCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.72 + Math.random() * 0.22;

      gritPositions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0.205 + Math.random() * 0.012
      );
    }

    gritGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(gritPositions, 3)
    );

    const gritMat = new THREE.PointsMaterial({
      color: 0x9a9a9a,
      size: 0.0048,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    const grit = new THREE.Points(gritGeo, gritMat);
    grit.position.set(0, 0, 0);
    grindingWheelGroup.add(grit);

    // Clean label rings attached to grinding wheel group, so they spin visibly
    const whiteRingGeo = new THREE.RingGeometry(0.42, 0.62, 180);
    const whiteRing = new THREE.Mesh(whiteRingGeo, white);
    whiteRing.position.set(0, 0, 0.205);
    grindingWheelGroup.add(whiteRing);

    const redOuterGeo = new THREE.RingGeometry(0.62, 0.69, 180);
    const redOuter = new THREE.Mesh(redOuterGeo, red);
    redOuter.position.set(0, 0, 0.214);
    grindingWheelGroup.add(redOuter);

    const redInnerGeo = new THREE.RingGeometry(0.31, 0.37, 180);
    const redInner = new THREE.Mesh(redInnerGeo, red);
    redInner.position.set(0, 0, 0.218);
    grindingWheelGroup.add(redInner);

    const blueAccentGeo = new THREE.RingGeometry(0.385, 0.41, 180);
    const blueAccent = new THREE.Mesh(blueAccentGeo, blue);
    blueAccent.position.set(0, 0, 0.222);
    grindingWheelGroup.add(blueAccent);

    // Regulating wheel assembly
    const regulatingWheelGroup = new THREE.Group();
    regulatingWheelGroup.position.set(regulatingX, centerY - 0.02, 0.02);
    group.add(regulatingWheelGroup);

    const regGeo = createWheelRingGeometry(0.53, 0.13, 0.32);
    const regulatingWheel = new THREE.Mesh(regGeo, regMat);
    regulatingWheel.position.set(0, 0, 0);
    regulatingWheelGroup.add(regulatingWheel);

    const regGritGeo = new THREE.BufferGeometry();
    const regGritPositions = [];
    const regGritCount = 620;

    for (let i = 0; i < regGritCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.2 + Math.random() * 0.28;

      regGritPositions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0.185 + Math.random() * 0.01
      );
    }

    regGritGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(regGritPositions, 3)
    );

    const regGritMat = new THREE.PointsMaterial({
      color: 0xb6b6ad,
      size: 0.0038,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });

    const regGrit = new THREE.Points(regGritGeo, regGritMat);
    regulatingWheelGroup.add(regGrit);


    // Workpiece: geometry is rotated so object can spin around Z centerline
    const wpGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.08, 96);
    wpGeo.rotateX(Math.PI / 2);
    wpGeo.center();

    const workpiece = new THREE.Mesh(wpGeo, steel);
    workpiece.position.set(workX, centerY - 0.05, 0.5);
    group.add(workpiece);

    // Work rest
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.14, -1);
    bladeShape.lineTo(0.14, -1);
    bladeShape.lineTo(0.12, -0.18);
    bladeShape.lineTo(0.05, 0.03);
    bladeShape.lineTo(-0.05, 0.03);
    bladeShape.lineTo(-0.12, -0.18);

    const restGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSize: 0.006,
      bevelThickness: 0.006,
    });

    restGeo.center();

    const rest = new THREE.Mesh(restGeo, restMat);
    rest.position.set(workX, -0.6, 0.34);
    group.add(rest);

    let dragging = false;
    let px = 0;
    let py = 0;

    const handleMouseDown = (e) => {
      dragging = true;
      px = e.clientX;
      py = e.clientY;
    };

    const handleMouseUp = () => {
      dragging = false;
    };

    const handleMouseMove = (e) => {
      if (!dragging) return;

      const dx = e.clientX - px;
      const dy = e.clientY - py;

      group.rotation.y += dx * 0.002;
      group.rotation.x += dy * 0.002;

      px = e.clientX;
      py = e.clientY;
    };

    const handleWheel = (e) => {
      e.preventDefault();
      setCameraZoom(camera.position.z + e.deltaY * 0.0035);
    };

    mount.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    mount.addEventListener("mousemove", handleMouseMove);
    mount.addEventListener("wheel", handleWheel, { passive: false });

    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Visible rotation of full assemblies
      grindingWheelGroup.rotation.z -= 0.025;
      regulatingWheelGroup.rotation.z -= 0.018;

      // Workpiece rolls around its own centerline like centerless grinding
      workpiece.rotation.z -= 0.045;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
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

      [
        gwGeo,
        gritGeo,
        whiteRingGeo,
        redOuterGeo,
        redInnerGeo,
        blueAccentGeo,
        regGeo,
        regGritGeo,
        wpGeo,
        restGeo,
      ].forEach((geo) => geo.dispose());

      [
        grindSideMat,
        grindFaceMat,
        regMat,
        steel,
        restMat,
        red,
        white,
        blue,
        gritMat,
        regGritMat,
      ].forEach((mat) => mat.dispose());

      abrasiveTex.dispose();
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
