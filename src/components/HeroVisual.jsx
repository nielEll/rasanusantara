import { lazy, Suspense } from 'react'
import { useInView } from '../hooks/useInView'
import WebGLGuard from '../three/WebGLGuard'
import { HeroFallback, HeroSkeleton } from '../three/SceneFallback'

const HeroScene = lazy(() => import('../three/HeroScene'))

export default function HeroVisual({ ready }) {
  const [ref, inView] = useInView({ threshold: 0, rootMargin: '120px' })

  return (
    <div ref={ref} className="h-full w-full" role="img" aria-label="Piring rendang Nusantara tiga dimensi yang berputar perlahan">
      <WebGLGuard fallback={<HeroFallback />}>
        <Suspense fallback={<HeroSkeleton />}>
          <HeroScene ready={ready} paused={!inView} />
        </Suspense>
      </WebGLGuard>
    </div>
  )
}
