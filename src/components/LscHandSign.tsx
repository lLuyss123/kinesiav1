import React from 'react';

interface HandPose {
  // Finger lengths: 0 = curled down, 0.45 = half bent/arched, 1 = extended up, -1 = pointing down
  index: number;
  middle: number;
  ring: number;
  pinky: number;
  thumb: 'side' | 'across' | 'out' | 'circle' | 'up' | 'between' | 'tucked';
  spread?: boolean;
  crossIndexMiddle?: boolean;
  horizontal?: boolean;
  archC?: boolean;
  circleO?: boolean;
  motion?: 'hook' | 'zig' | 'wave' | 'chin-out' | 'circle-chest' | 'sunrise' | 'c-pulse';
}

const POSES: Record<string, HandPose> = {
  A: { index: 0, middle: 0, ring: 0, pinky: 0, thumb: 'side' },
  B: { index: 1, middle: 1, ring: 1, pinky: 1, thumb: 'across' },
  C: { index: 0.65, middle: 0.65, ring: 0.65, pinky: 0.65, thumb: 'out', archC: true },
  D: { index: 1, middle: 0.35, ring: 0.35, pinky: 0.35, thumb: 'circle' },
  E: { index: 0.35, middle: 0.35, ring: 0.35, pinky: 0.35, thumb: 'tucked' },
  F: { index: 0.35, middle: 1, ring: 1, pinky: 1, thumb: 'circle', spread: true },
  G: { index: 1, middle: 0, ring: 0, pinky: 0, thumb: 'out', horizontal: true },
  H: { index: 1, middle: 1, ring: 0, pinky: 0, thumb: 'tucked', horizontal: true },
  I: { index: 0, middle: 0, ring: 0, pinky: 1, thumb: 'across' },
  J: { index: 0, middle: 0, ring: 0, pinky: 1, thumb: 'across', motion: 'hook' },
  K: { index: 1, middle: 1, ring: 0, pinky: 0, thumb: 'between', spread: true },
  L: { index: 1, middle: 0, ring: 0, pinky: 0, thumb: 'out' },
  M: { index: 0.28, middle: 0.28, ring: 0.28, pinky: 0, thumb: 'tucked' },
  N: { index: 0.28, middle: 0.28, ring: 0, pinky: 0, thumb: 'tucked' },
  O: { index: 0.5, middle: 0.5, ring: 0.5, pinky: 0.5, thumb: 'circle', circleO: true },
  P: { index: -1, middle: -0.8, ring: 0, pinky: 0, thumb: 'between', spread: true },
  R: { index: 1, middle: 1, ring: 0, pinky: 0, thumb: 'across', crossIndexMiddle: true },
  S: { index: 0, middle: 0, ring: 0, pinky: 0, thumb: 'across' },
  T: { index: 0.25, middle: 0, ring: 0, pinky: 0, thumb: 'between' },
  U: { index: 1, middle: 1, ring: 0, pinky: 0, thumb: 'across' },
  V: { index: 1, middle: 1, ring: 0, pinky: 0, thumb: 'across', spread: true },
  Z: { index: 1, middle: 0, ring: 0, pinky: 0, thumb: 'across', motion: 'zig' },
  HOLA: { index: 1, middle: 1, ring: 1, pinky: 1, thumb: 'out', spread: true, motion: 'wave' },
  GRACIAS: { index: 1, middle: 1, ring: 1, pinky: 1, thumb: 'side', motion: 'chin-out' },
  POR_FAVOR: { index: 1, middle: 1, ring: 1, pinky: 1, thumb: 'side', motion: 'circle-chest' },
  BUENOS_DIAS: { index: 1, middle: 1, ring: 1, pinky: 1, thumb: 'out', spread: true, motion: 'sunrise' },
  COLOMBIA: { index: 0.65, middle: 0.65, ring: 0.65, pinky: 0.65, thumb: 'out', archC: true, motion: 'c-pulse' },
};

export const LscHandSign: React.FC<{
  signId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ signId, size = 'md', className = '' }) => {
  const key = signId.toUpperCase();
  const pose: HandPose = POSES[key] || {
    index: 1,
    middle: 1,
    ring: 1,
    pinky: 1,
    thumb: 'out',
    spread: true,
  };

  const sizeClass =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24';

  const renderFinger = (
    x: number,
    len: number,
    tilt = 0,
    width = 11
  ) => {
    const palmTopY = 58;
    if (len === 0) {
      // Curled knuckle
      return (
        <rect
          x={x - width / 2}
          y={palmTopY - 8}
          width={width}
          height={14}
          rx={width / 2}
          fill="#DCE3EF"
          stroke="#005590"
          strokeWidth="2.4"
        />
      );
    }
    if (len < 0) {
      // Pointing downward (e.g. P)
      const h = Math.abs(len) * 34;
      return (
        <g transform={`rotate(${tilt} ${x} ${palmTopY + 18})`}>
          <rect
            x={x - width / 2}
            y={palmTopY + 16}
            width={width}
            height={h}
            rx={width / 2}
            fill="#FFFFFF"
            stroke="#005590"
            strokeWidth="2.4"
          />
          <line
            x1={x - 2.5}
            y1={palmTopY + 16 + h * 0.5}
            x2={x + 2.5}
            y2={palmTopY + 16 + h * 0.5}
            stroke="#717782"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      );
    }

    const height = 16 + len * 28;
    const y = palmTopY - height + 4;
    return (
      <g transform={`rotate(${tilt} ${x} ${palmTopY})`}>
        <rect
          x={x - width / 2}
          y={y}
          width={width}
          height={height}
          rx={width / 2}
          fill={len < 0.5 ? '#ECEEF4' : '#FFFFFF'}
          stroke="#005590"
          strokeWidth="2.4"
        />
        {len >= 0.6 && (
          <line
            x1={x - 2.5}
            y1={y + height * 0.45}
            x2={x + 2.5}
            y2={y + height * 0.45}
            stroke="#9ECAFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  const renderMotionOverlay = () => {
    if (!pose.motion) return null;
    if (pose.motion === 'hook') {
      return (
        <path
          d="M84 36 C92 52, 84 68, 70 64"
          fill="none"
          stroke="#F15A30"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-coral)"
        />
      );
    }
    if (pose.motion === 'zig') {
      return (
        <path
          d="M28 24 L56 24 L32 44 L60 44"
          fill="none"
          stroke="#F15A30"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    }
    if (pose.motion === 'wave') {
      return (
        <>
          <path
            d="M24 30 C20 22, 24 14, 32 12"
            fill="none"
            stroke="#00B49B"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M96 30 C100 22, 96 14, 88 12"
            fill="none"
            stroke="#00B49B"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      );
    }
    if (pose.motion === 'chin-out') {
      return (
        <path
          d="M86 52 L106 62"
          fill="none"
          stroke="#00B49B"
          strokeWidth="3.2"
          strokeLinecap="round"
          markerEnd="url(#arrow-teal)"
        />
      );
    }
    if (pose.motion === 'circle-chest') {
      return (
        <path
          d="M88 66 A14 14 0 1 1 76 52"
          fill="none"
          stroke="#00B49B"
          strokeWidth="3"
          strokeLinecap="round"
          markerEnd="url(#arrow-teal)"
        />
      );
    }
    if (pose.motion === 'sunrise') {
      return (
        <path
          d="M60 18 L60 6 M44 22 L38 12 M76 22 L82 12"
          fill="none"
          stroke="#F15A30"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    }
    if (pose.motion === 'c-pulse') {
      return (
        <path
          d="M88 46 L102 46 M88 58 L102 58"
          fill="none"
          stroke="#00B49B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
    }
    return null;
  };

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${sizeClass} select-none ${className}`}
      role="img"
      aria-label={`Seña LSC para ${signId}`}
    >
      <defs>
        <marker
          id="arrow-coral"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#F15A30" />
        </marker>
        <marker
          id="arrow-teal"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#00B49B" />
        </marker>
      </defs>

      <g transform={pose.horizontal ? 'rotate(90 60 64) translate(-6, 4)' : ''}>
        {pose.archC ? (
          /* Special C-arch silhouette */
          <g>
            <path
              d="M78 36 C50 22, 34 38, 34 62 C34 86, 52 96, 78 82"
              fill="none"
              stroke="#005590"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M78 36 C50 22, 34 38, 34 62 C34 86, 52 96, 78 82"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <rect x="46" y="88" width="22" height="18" rx="6" fill="#DCE3EF" stroke="#005590" strokeWidth="2.4" />
          </g>
        ) : pose.circleO ? (
          /* Special O-circle silhouette */
          <g>
            <ellipse
              cx="60"
              cy="52"
              rx="22"
              ry="24"
              fill="#FFFFFF"
              stroke="#005590"
              strokeWidth="10"
            />
            <ellipse
              cx="60"
              cy="52"
              rx="15"
              ry="17"
              fill="#F1F3FA"
              stroke="#006EB8"
              strokeWidth="2"
            />
            <rect x="47" y="76" width="26" height="26" rx="8" fill="#FFFFFF" stroke="#005590" strokeWidth="2.4" />
          </g>
        ) : (
          <g>
            {/* Wrist */}
            <rect
              x="44"
              y="88"
              width="32"
              height="20"
              rx="8"
              fill="#ECEEF4"
              stroke="#005590"
              strokeWidth="2.4"
            />

            {/* Fingers (index -> pinky) */}
            {renderFinger(
              41,
              pose.index,
              pose.spread ? -10 : pose.crossIndexMiddle ? 8 : 0
            )}
            {renderFinger(
              53,
              pose.middle,
              pose.spread ? 4 : pose.crossIndexMiddle ? -8 : 0
            )}
            {renderFinger(65, pose.ring, pose.spread ? 8 : 0)}
            {renderFinger(77, pose.pinky, pose.spread ? 14 : 0, 10)}

            {/* Palm */}
            <rect
              x="34"
              y="55"
              width="50"
              height="40"
              rx="16"
              fill="#FFFFFF"
              stroke="#005590"
              strokeWidth="2.6"
            />
            {/* Palm crease */}
            <path
              d="M44 74 C54 70, 66 72, 74 78"
              fill="none"
              stroke="#C0C7D3"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Thumb */}
            {pose.thumb === 'side' && (
              <rect
                x="23"
                y="48"
                width="12"
                height="28"
                rx="6"
                transform="rotate(-8 29 62)"
                fill="#FFFFFF"
                stroke="#005590"
                strokeWidth="2.4"
              />
            )}
            {pose.thumb === 'out' && (
              <rect
                x="14"
                y="62"
                width="28"
                height="12"
                rx="6"
                transform="rotate(-12 28 68)"
                fill="#FFFFFF"
                stroke="#005590"
                strokeWidth="2.4"
              />
            )}
            {pose.thumb === 'across' && (
              <rect
                x="33"
                y="60"
                width="34"
                height="12"
                rx="6"
                transform="rotate(-8 50 66)"
                fill="#ECEEF4"
                stroke="#005590"
                strokeWidth="2.4"
              />
            )}
            {pose.thumb === 'tucked' && (
              <rect
                x="35"
                y="64"
                width="26"
                height="11"
                rx="5.5"
                fill="#DCE3EF"
                stroke="#005590"
                strokeWidth="2.2"
              />
            )}
            {pose.thumb === 'between' && (
              <rect
                x="41"
                y="45"
                width="12"
                height="28"
                rx="6"
                transform="rotate(14 47 59)"
                fill="#70F9DD"
                stroke="#006B5B"
                strokeWidth="2.4"
              />
            )}
            {pose.thumb === 'circle' && (
              <circle
                cx="42"
                cy="58"
                r="9"
                fill="#E2EDFF"
                stroke="#005590"
                strokeWidth="2.6"
              />
            )}
          </g>
        )}
      </g>

      {renderMotionOverlay()}
    </svg>
  );
};
