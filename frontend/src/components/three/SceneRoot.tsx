import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { useHasActive3DViews } from '../../lib/service3d';

/**
 * One fixed, transparent WebGL canvas for the whole site. Every small 3D object on a page is a
 * drei <View> that draws into this canvas inside its own DOM rectangle, and pauses (`frameloop="never"`)
 * whenever zero views are visible on screen.
 */
export default function SceneRoot() {
  const active = useHasActive3DViews();
  return (
    <Canvas
      flat
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', stencil: false }}
      eventSource={document.getElementById('root') ?? undefined}
      eventPrefix="client"
      style={{ position: 'fixed', inset: 0, zIndex: 30, pointerEvents: 'none' }}
      camera={{ position: [0, 0, 6], fov: 32 }}
      aria-hidden="true"
    >
      <View.Port />
    </Canvas>
  );
}
