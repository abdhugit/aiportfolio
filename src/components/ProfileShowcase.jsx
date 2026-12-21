import { useEffect, useState } from 'react';
import { FiCode, FiMapPin } from 'react-icons/fi';
import { HERO_DATA } from '../data/hero';

/**
 * Responsive, animated profile picture card for the Hero section.
 * - Automatically uses `public/profile.jpg` if present, otherwise falls back to SVG placeholder
 * - Subtle floating motion + rotating gradient halo (respects prefers-reduced-motion)
 * - Smooth 3D perspective tilt on hover for pointer devices
 */
function ProfileShowcase() {
  const { fallbackSrc, candidatePaths, alt, badgeTop, badgeBottom } =
    HERO_DATA.profileImage;

  const [imageSrc, setImageSrc] = useState(fallbackSrc);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const [canAnimateMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    return !reducedMotion && finePointer;
  });

  // Load /profile.{jpg,jpeg,png,webp} automatically if present in public/
  useEffect(() => {
    const controller = new AbortController();

    async function findProfileImage() {
      for (const path of candidatePaths) {
        try {
          const response = await fetch(path, {
            method: 'HEAD',
            cache: 'no-store',
            signal: controller.signal,
          });
          const contentType = response.headers.get('content-type') || '';
          if (response.ok && contentType.startsWith('image/')) {
            const imageUrl = new URL(path, window.location.href);
            imageUrl.searchParams.set('v', Date.now().toString());
            setImageSrc(imageUrl.toString());
            return;
          }
        } catch {
          if (controller.signal.aborted) return;
        }
      }
    }

    findProfileImage();

    return () => controller.abort();
  }, [candidatePaths]);

  function handleMouseMove(event) {
    if (!canAnimateMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-yRatio * 14).toFixed(2)),
      rotateY: Number((xRatio * 14).toFixed(2)),
    });
    setGlow({
      x: Number((((event.clientX - rect.left) / rect.width) * 100).toFixed(2)),
      y: Number((((event.clientY - rect.top) / rect.height) * 100).toFixed(2)),
    });
  }

  function handleMouseLeave() {
    if (!canAnimateMotion) return;
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlow({ x: 50, y: 50 });
  }

  return (
    <div className="relative mx-auto w-full max-w-[260px] py-4 sm:max-w-[320px] md:max-w-[360px] lg:max-w-[390px]">
      {/* Soft ambient background glow (contained cleanly so it never causes overflow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-accent/20 blur-3xl"
      />

      {/* Interactive 3D perspective container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="profile-showcase-3d relative animate-float"
        style={{
          perspective: '1000px',
        }}
      >
        <div
          className="relative rounded-3xl p-[2px] transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(${tilt.rotateX || tilt.rotateY ? 22 : 0}px)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-5 inset-y-2 rotate-6 rounded-[48%_48%_28px_28px] border border-accent-secondary/45"
            style={{ transform: 'translateZ(8px) rotate(6deg)' }}
          />

          <div
            className="profile-frame-3d relative mx-auto w-[88%] overflow-hidden rounded-[48%_48%_26px_26px] border border-white/15 bg-bg-secondary p-2 shadow-[0_30px_70px_rgba(0,0,0,0.55),0_12px_35px_rgba(37,99,235,0.2)] sm:p-2.5"
            style={{
              transform: 'translateZ(26px)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="relative overflow-hidden rounded-[48%_48%_20px_20px] bg-bg-primary">
              <img
                src={imageSrc}
                alt={alt}
                onError={() => setImageSrc(fallbackSrc)}
                className="aspect-[4/5] w-full object-cover object-[center_30%] transition-transform duration-700 ease-out"
                style={{
                  transform: `translateX(${(glow.x - 50) * 0.035}px) translateY(${(glow.y - 50) * 0.035}px) scale(${tilt.rotateX || tilt.rotateY ? 1.045 : 1})`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(34,211,238,0.2), transparent 32%), linear-gradient(to top, rgba(7,11,20,0.8), transparent 42%)`,
                }}
              />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center px-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-bg-primary/65 px-3 py-1.5 text-[11px] font-semibold text-text-primary shadow-lg backdrop-blur-md">
                  <FiCode className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
                  {badgeTop}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute right-0 top-[22%] grid h-14 w-14 place-items-center rounded-full border border-accent-secondary/30 bg-bg-secondary/90 text-accent-secondary shadow-xl backdrop-blur-md animate-float-delayed sm:-right-1 sm:h-16 sm:w-16">
          <FiCode className="h-5 w-5" aria-hidden="true" />
        </div>

        <div className="pointer-events-none absolute -bottom-1 left-1 inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary/95 px-3 py-1.5 text-xs font-medium text-text-primary shadow-lg backdrop-blur-md animate-float">
          <FiMapPin className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
          <span>{badgeBottom}</span>
        </div>
      </div>
    </div>
  );
}

export default ProfileShowcase;
