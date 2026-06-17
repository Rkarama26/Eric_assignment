import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { PCDLoader } from "three/examples/jsm/loaders/PCDLoader.js";
import "./views.css";

interface MapView3DProps {
  zoom: number;
  compact?: boolean;
}

export function MapView3D({ zoom, compact = false }: MapView3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    try {
      const width = container.clientWidth;
      const height = container.clientHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x111111);

      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 2000);
      camera.position.set(50, 60, 80);
      camera.lookAt(0, 0, 0);

      // Renderer setup
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        precision: "highp",
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Controls setup
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 3;
      controls.minDistance = 10;
      controls.maxDistance = 500;

      //  Add lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
      directionalLight.position.set(100, 100, 100);
      directionalLight.castShadow = true;
      scene.add(directionalLight);

      const pointLight = new THREE.PointLight(0x4ade80, 0.5);
      pointLight.position.set(0, 30, 0);
      scene.add(pointLight);

      //  Grid helper for reference
      //   const gridHelper = new THREE.GridHelper(200, 20, 0x333333, 0x222222);
      //   gridHelper.position.y = -5;
      //   scene.add(gridHelper);

      //  load pcd file
      const loader = new PCDLoader();

      loader.load(
        "/object.pcd",
        (points) => {
          //  Center geometry
          points.geometry.center();

          //   different scales
          const bbox = points.geometry.boundingBox;
          if (bbox) {
            const size = bbox.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 100 / maxDim; // Normalize to 100 units
            points.geometry.scale(scale, scale, scale);
          }

          //  Configure material
          points.material.size = 0.8;
          points.material.sizeAttenuation = true;
          points.material.vertexColors = true;

          //  Add to scene
          scene.add(points);

          console.log(
            ` Loaded ${points.geometry.attributes.position.count} points`,
          );
          setIsLoading(false);
          setError(null);
        },
        (progress) => {
          //  Loading 
          const percentComplete = (progress.loaded / progress.total) * 100;
          console.log(`Loading: ${percentComplete.toFixed(2)}%`);
        },
        (error) => {
          console.error("Error loading PCD:", error);
          setError("Failed to load point cloud");
          setIsLoading(false);
        },
      );

      //   loop
      let animationId: number;

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      };

      animate();

      //   window resize
      const handleResize = () => {
        if (!container) return;

        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;

        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(newWidth, newHeight);
      };

      window.addEventListener("resize", handleResize);

      //  Cleanup function
      return () => {
        // cancelAnimationFrame(animationId);

        controls.dispose();
        renderer.dispose();

        window.removeEventListener("resize", handleResize);

        if (container && renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      console.error("Error initializing Three.js:", err);
      setError("Failed to initialize 3D view");
      setIsLoading(false);
    }
  }, []);

  //  Handle zoom separately
//   useEffect(() => {
//     if (!containerRef.current) return;

//     containerRef.current.style.transform = `scale(${zoom})`;
//     containerRef.current.style.transformOrigin = "top left";
//     containerRef.current.style.transition = "transform 0.2s ease";
//   }, [zoom]);

  return (
    <div
      ref={containerRef}
      className={`map-view${compact ? " map-view--compact" : ""}`}
    >
      {isLoading && (
        <div className="map-view__loading">
          <div className="map-view__spinner"></div>
          <p>Loading 3D warehouse...</p>
        </div>
      )}

      {error && (
        <div className="map-view__error">
          <p> {error}</p>
          <p className="map-view__error-hint">
            Make sure /warehouse.pcd exists in public folder
          </p>
        </div>
      )}
    </div>
  );
}
