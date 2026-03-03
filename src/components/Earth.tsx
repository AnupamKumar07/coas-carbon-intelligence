import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, useTexture, PerspectiveCamera, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Custom atmosphere shader
const atmosphereVertexShader = `
varying vec3 vNormal;
void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const atmosphereFragmentShader = `
varying vec3 vNormal;
void main() {
    float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
    gl_FragColor = vec4(0.2, 0.5, 1.0, 0.8) * intensity;
}
`;

interface EarthProps {
  timezone?: string;
  autoRotate?: boolean;
  revolutionSpeed?: number;
}

export function Earth({
  timezone = 'UTC',
  autoRotate = true,
  revolutionSpeed = 0.02
}: EarthProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const groupRef = useRef<THREE.Group>(null);

  const CAMERA_DISTANCE = 4.2;

  const [
    earthMap,
    earthNormalMap,
    earthSpecularMap,
    earthCloudsMap,
    earthNightMap
  ] = useTexture([
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_lights_2048.png'
  ]);

  // Create custom atmosphere shader material
  const atmosphereMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false
    });
  }, []);

  // Calculate initial rotation based on timezone
  const getInitialRotation = () => {
    const date = new Date();
    const timeZoneOffset = date.getTimezoneOffset();
    const localTime = date.getTime() - (timeZoneOffset * 60 * 1000);
    const utcHours = new Date(localTime).getUTCHours();
    return (utcHours / 24) * Math.PI * 2;
  };

  useFrame(({ clock, mouse }) => {
    if (earthRef.current && cloudRef.current && cameraRef.current && groupRef.current) {
      // Rotate every 40s visually instead of 24h
      const VISUAL_ROTATION_SPEED = (2 * Math.PI) / 40;

      earthRef.current.rotation.y = getInitialRotation() + (clock.getElapsedTime() * VISUAL_ROTATION_SPEED);
      cloudRef.current.rotation.y = getInitialRotation() + (clock.getElapsedTime() * VISUAL_ROTATION_SPEED * 1.1);

      if (autoRotate) {
        // Slow orbit revolution
        const angle = clock.getElapsedTime() * revolutionSpeed;
        const groupX = Math.sin(angle) * 0.2;
        const groupZ = Math.cos(angle) * 0.2;
        groupRef.current.position.set(groupX, 0, groupZ);
      }

      // Smooth parallax effect
      const targetX = mouse.x * 0.3;
      const targetY = mouse.y * 0.3;

      cameraRef.current.position.x += (targetX - cameraRef.current.position.x) * 0.05;
      cameraRef.current.position.y += (targetY - cameraRef.current.position.y + CAMERA_DISTANCE * 0.2) * 0.05;
      cameraRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[0, CAMERA_DISTANCE * 0.2, CAMERA_DISTANCE]}
        fov={45}
      />

      <group ref={groupRef} rotation={[0, 0, THREE.MathUtils.degToRad(-23.5)]}>
        {/* Sun light */}
        <directionalLight
          position={[5, 1, 5]}
          intensity={1.2}
          color="#ffffff"
        />

        {/* Ambient light for slight illumination of dark side */}
        <ambientLight intensity={0.02} color="#4a5568" />

        {/* Floating Particles around Earth */}
        <Sparkles
          count={100}
          scale={3}
          size={1.5}
          speed={0.2}
          opacity={0.4}
          color="#38bdf8"
        />

        {/* Stars background */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />

        {/* Earth */}
        <Sphere ref={earthRef} args={[1, 128, 128]}>
          <meshPhongMaterial
            map={earthMap}
            normalMap={earthNormalMap}
            normalScale={new THREE.Vector2(4, 4)}
            specularMap={earthSpecularMap}
            shininess={25}
            specular={new THREE.Color(0x333333)}
            bumpScale={0.03}
            emissiveMap={earthNightMap}
            emissive={new THREE.Color(0xffffff)}
            emissiveIntensity={1.2}
          />
        </Sphere>

        {/* Clouds */}
        <Sphere ref={cloudRef} args={[1.008, 128, 128]}>
          <meshPhongMaterial
            map={earthCloudsMap}
            transparent={true}
            opacity={0.35}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </Sphere>

        {/* Inner atmosphere glow */}
        <Sphere args={[1.015, 128, 128]}>
          <meshPhongMaterial
            transparent={true}
            opacity={0.12}
            color={new THREE.Color(0x2266cc)}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </Sphere>

        {/* Outer atmosphere glow */}
        <Sphere args={[1.1, 128, 128]} material={atmosphereMaterial} />
      </group>
    </>
  );
}