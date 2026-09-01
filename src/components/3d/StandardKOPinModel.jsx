import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import ModelZoomControls from "./ModelZoomControls";

function disposeObject(object) {
  object.traverse((child) => {
    if (!child.isMesh) return;

    if (child.geometry) {
      child.geometry.dispose();
    }

    if (Array.isArray(child.material)) {
      child.material.forEach((material) => material?.dispose());
    } else {
      child.material?.dispose();
    }
  });
}

/*
  Creates a revolved pin from an axial profile.

  Each profile point:
  [radius, yPosition]

  Important:
  Duplicate Y positions are intentionally used at
  shoulders to create true sharp 90-degree steps.
*/
function createLathePart(profile, material) {
  const points = profile.map(
    ([radius, y]) => new THREE.Vector2(radius, y)
  );

  const geometry = new THREE.LatheGeometry(
    points,
    160,
    0,
    Math.PI * 2
  );

  /*
    Do NOT add bevels or chamfers.
    Keep the geometry exactly as defined by the profile.
  */
  geometry.computeVertexNormals();

  return new THREE.Mesh(geometry, material);
}

export default function StandardKOPinModel({
  style = "style1",
  length = 6,
  diameter = 0.375,
}) {
  const mountRef = useRef(null);
  const groupRef = useRef(null);
  const materialsRef = useRef(null);

  const zoomControlsRef = useRef({
    zoomIn: () => {},
    zoomOut: () => {},
  });

  /*
    ============================================
    THREE.JS SCENE
    ============================================
  */
  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();

    /*
      CAMERA
    */
    const camera = new THREE.PerspectiveCamera(
      35,
      width / height,
      0.1,
      100
    );

    camera.position.set(0, 0.65, 8.4);

    const minCameraZ = 3.5;
    const maxCameraZ = 11;

    const setCameraZoom = (nextZ) => {
      camera.position.z = THREE.MathUtils.clamp(
        nextZ,
        minCameraZ,
        maxCameraZ
      );

      camera.updateProjectionMatrix();
    };

    zoomControlsRef.current = {
      zoomIn: () => {
        setCameraZoom(camera.position.z - 0.75);
      },

      zoomOut: () => {
        setCameraZoom(camera.position.z + 0.75);
      },
    };

    /*
      RENDERER
    */
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(width, height);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.75)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping =
      THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.2;

    mount.appendChild(renderer.domElement);

    /*
      LIGHTING
    */
    scene.add(
      new THREE.AmbientLight(
        0xffffff,
        0.78
      )
    );

    const keyLight = new THREE.DirectionalLight(
      0xffffff,
      2.4
    );

    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(
      0xb9d7ff,
      1.5
    );

    fillLight.position.set(-5, 2, -4);
    scene.add(fillLight);

    const warmLight = new THREE.PointLight(
      0xffc4b8,
      1.2,
      12
    );

    warmLight.position.set(0, -1.5, 4);
    scene.add(warmLight);

    /*
      MAIN MODEL GROUP
    */
    const group = new THREE.Group();

    group.rotation.x = 0.3;
    group.rotation.z = -0.4;

    scene.add(group);

    groupRef.current = group;

    /*
      MATERIALS
    */
    materialsRef.current = {
      steel: new THREE.MeshStandardMaterial({
        color: 0xd7d7d2,
        metalness: 1,
        roughness: 0.17,
      }),

      highlight: new THREE.MeshStandardMaterial({
        color: 0xf2f1e8,
        metalness: 1,
        roughness: 0.11,
        side: THREE.DoubleSide,
      }),
    };

    /*
      DRAG CONTROLS
    */
    let isDragging = false;
    let previousX = 0;
    let previousY = 0;

    const handlePointerDown = (event) => {
      isDragging = true;

      previousX = event.clientX;
      previousY = event.clientY;

      mount.setPointerCapture?.(event.pointerId);
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handlePointerMove = (event) => {
      if (!isDragging) return;

      const deltaX = event.clientX - previousX;
      const deltaY = event.clientY - previousY;

      group.rotation.y += deltaX * 0.008;
      group.rotation.x += deltaY * 0.006;

      previousX = event.clientX;
      previousY = event.clientY;
    };

    /*
      MOUSE WHEEL ZOOM
    */
    const handleWheel = (event) => {
      event.preventDefault();

      setCameraZoom(
        camera.position.z +
          event.deltaY * 0.004
      );
    };

    mount.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    window.addEventListener(
      "pointerup",
      handlePointerUp
    );

    mount.addEventListener(
      "pointermove",
      handlePointerMove
    );

    mount.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    /*
      RENDER LOOP
    */
    let animationId;

    const animate = () => {
      animationId =
        requestAnimationFrame(animate);

      renderer.render(scene, camera);
    };

    animate();

    /*
      RESIZE
    */
    const handleResize = () => {
      const nextWidth = mount.clientWidth;
      const nextHeight = mount.clientHeight;

      camera.aspect =
        nextWidth / nextHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        nextWidth,
        nextHeight
      );
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    /*
      CLEANUP
    */
    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        "resize",
        handleResize
      );

      mount.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      window.removeEventListener(
        "pointerup",
        handlePointerUp
      );

      mount.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      mount.removeEventListener(
        "wheel",
        handleWheel
      );

      zoomControlsRef.current = {
        zoomIn: () => {},
        zoomOut: () => {},
      };

      disposeObject(group);

      Object.values(
        materialsRef.current || {}
      ).forEach((material) => {
        material?.dispose();
      });

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(
          renderer.domElement
        );
      }
    };
  }, []);

  /*
    ============================================
    BUILD THE PIN
    ============================================
  */
  useEffect(() => {
    const group = groupRef.current;
    const materials = materialsRef.current;

    if (!group || !materials) return;

    /*
      REMOVE OLD MODEL
    */
    while (group.children.length > 0) {
      const child = group.children.pop();
      disposeObject(child);
    }

    /*
      VISUAL SCALE
    */
    const visualLength =
      THREE.MathUtils.mapLinear(
        length,
        2,
        12,
        2.2,
        5.35
      );

    const bodyRadius =
      THREE.MathUtils.clamp(
        THREE.MathUtils.mapLinear(
          diameter,
          0.062,
          1,
          0.065,
          0.44
        ),
        0.065,
        0.44
      );

    const halfLength =
      visualLength / 2;

    const inchesToVisual =
      visualLength / length;

    /*
      HEAD RADIUS

      Styles 2 and 3 have a larger
      head than the main body.
    */
    const headRadius = THREE.MathUtils.clamp(
      Math.max(
        bodyRadius * 1.35,
        bodyRadius + 0.035
      ),
      bodyRadius * 1.12,
      bodyRadius * 1.5
    );

    /*
      ============================================
      STYLE 1
      ============================================

      Straight cylindrical body.
      Sharp flat ends.
    */
    if (style === "style1") {
      const profile = [
        [0, -halfLength],
        [bodyRadius, -halfLength],
        [bodyRadius, halfLength],
        [0, halfLength],
      ];

      const pin = createLathePart(
        profile,
        materials.steel
      );

      group.add(pin);
    }

    /*
      ============================================
      STYLE 2
      ============================================

      Straight smaller body.

      Sharp 90-degree shoulder.

      Larger head section.

      1/32-inch head feature.
    */
    if (style === "style2") {
      const headLength = Math.max(
        (1 / 32) * inchesToVisual,
        bodyRadius * 0.28
      );

      const shoulderY =
        halfLength - headLength;

      const profile = [
        /*
          Bottom flat face
        */
        [0, -halfLength],

        /*
          Main body
        */
        [bodyRadius, -halfLength],

        [bodyRadius, shoulderY],

        /*
          Sharp 90-degree shoulder
        */
        [headRadius, shoulderY],

        /*
          Larger straight head
        */
        [headRadius, halfLength],

        /*
          Sharp flat top face
        */
        [0, halfLength],
      ];

      const pin = createLathePart(
        profile,
        materials.steel
      );

      group.add(pin);
    }

    /*
      ============================================
      STYLE 3
      ============================================

      Straight smaller body.

      Sharp beginning of form.

      Actual 20-degree outward
      transition.

      Larger .125-inch head section.

      Sharp top face.
    */
    if (style === "style3") {
      const headLength = Math.max(
        0.125 * inchesToVisual,
        bodyRadius * 0.65
      );

      const angle20 =
        THREE.MathUtils.degToRad(20);

      const radiusDifference =
        headRadius - bodyRadius;

      /*
        Geometry length required
        for a 20-degree form.
      */
      let transitionLength =
        radiusDifference /
        Math.tan(angle20);

      transitionLength =
        THREE.MathUtils.clamp(
          transitionLength,
          bodyRadius * 0.12,
          bodyRadius * 1.8
        );

      const headStart =
        halfLength - headLength;

      const transitionStart =
        headStart - transitionLength;

      const profile = [
        /*
          Bottom flat face
        */
        [0, -halfLength],

        /*
          Main body
        */
        [bodyRadius, -halfLength],

        [bodyRadius, transitionStart],

        /*
          Sharp start of the
          20-degree transition
        */
        [headRadius, headStart],

        /*
          Larger straight head
        */
        [headRadius, halfLength],

        /*
          Sharp flat top
        */
        [0, halfLength],
      ];

      const pin = createLathePart(
        profile,
        materials.steel
      );

      group.add(pin);
    }

    /*
      ============================================
      POLISHED BODY HIGHLIGHT
      ============================================

      This does not modify the pin
      geometry. It only adds a subtle
      reflection along the body.
    */
    const highlightGeometry =
      new THREE.CylinderGeometry(
        bodyRadius * 1.001,
        bodyRadius * 1.001,
        visualLength * 0.96,
        160,
        1,
        true,
        -0.16,
        0.18
      );

    const highlight = new THREE.Mesh(
      highlightGeometry,
      materials.highlight
    );

    group.add(highlight);
  }, [
    style,
    length,
    diameter,
  ]);

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0">
        <div
          ref={mountRef}
          className="h-full w-full cursor-grab touch-none rounded-[1.5rem] active:cursor-grabbing"
          aria-label="Interactive 3D Standard KO pin model"
        />
      </div>

      <ModelZoomControls
        onZoomIn={() =>
          zoomControlsRef.current.zoomIn()
        }
        onZoomOut={() =>
          zoomControlsRef.current.zoomOut()
        }
      />
    </div>
  );
}