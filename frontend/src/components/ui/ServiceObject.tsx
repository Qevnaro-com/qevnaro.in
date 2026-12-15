import React, { Suspense, lazy } from 'react';
import { LineArt, type LineArtKind } from './line-art/LineArt';
import type { ObjectKind } from '../three/objects';
import { useCanUse3D, useIdle } from '../../lib/service3d';
import { useVisible } from '../../lib/useVisible';

const ObjectView = lazy(() => import('../three/objects'));

const FALLBACK: Record<ObjectKind, LineArtKind> = { build: 'code', grow: 'growth', brand: 'brand', automate: 'ai' };

/**
 * A live 3D object for a service group. Server HTML, off-screen cards, and devices without
 * WebGL get the matching line drawing instead; the 3D view renders only while on screen.
 */
export const ServiceObject: React.FC<{ kind: ObjectKind; className?: string }> = ({ kind, className = '' }) => {
  const [ref, visible] = useVisible<HTMLDivElement>('240px');
  const idle = useIdle();
  const ok = useCanUse3D();
  const live = idle && ok && visible;

  return (
    <div ref={ref} className={`relative ${className}`} aria-hidden="true">
      <div className={`absolute inset-0 text-brand-navy transition-opacity duration-500 ${live ? 'opacity-0' : 'opacity-100'}`}>
        <LineArt kind={FALLBACK[kind]} className="h-full w-full" />
      </div>
      {live && (
        <Suspense fallback={null}>
          <ObjectView kind={kind} className="absolute inset-0" />
        </Suspense>
      )}
    </div>
  );
};

export default ServiceObject;
