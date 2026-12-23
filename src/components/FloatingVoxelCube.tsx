interface FloatingVoxelCubeProps {
  size?: number;
  color?: "emerald" | "diamond" | "redstone";
  className?: string;
}

const COLOR_MAP = {
  emerald: {
    edge: "rgba(34, 197, 94, 0.42)",
    face: "rgba(34, 197, 94, 0.03)",
  },
  diamond: {
    edge: "rgba(56, 189, 248, 0.42)",
    face: "rgba(56, 189, 248, 0.03)",
  },
  redstone: {
    edge: "rgba(239, 68, 68, 0.38)",
    face: "rgba(239, 68, 68, 0.03)",
  },
};

export default function FloatingVoxelCube({
  size = 84,
  color = "diamond",
  className = "",
}: FloatingVoxelCubeProps) {
  const half = size / 2;
  const theme = COLOR_MAP[color];
  const faces = [
    `translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div aria-hidden="true" className={`voxel-scene pointer-events-none ${className}`}>
      <div
        data-voxel-spin
        style={{ width: size, height: size, transform: "rotateX(22deg) rotateY(-28deg)" }}
        className="voxel-cube"
      >
        {faces.map((transform, i) => (
          <div
            key={i}
            style={{
              transform,
              border: `1px solid ${theme.edge}`,
              backgroundColor: theme.face,
            }}
            className="voxel-face"
          />
        ))}
      </div>
    </div>
  );
}
