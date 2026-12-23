const LIGHTS_PER_STREAM = 3;

const toPath = (points) => points.slice(1).reduce((path, end, i) => {
  const start = points[i];
  const before = points[i - 1] || start;
  const after = points[i + 2] || end;
  const startControl = start.map((value, axis) => value + (end[axis] - before[axis]) / 6);
  const endControl = end.map((value, axis) => value - (after[axis] - start[axis]) / 6);
  return `${path} C${startControl} ${endControl} ${end}`;
}, `M${points[0]}`);

const LightStreams = ({ streams }) => (
  <svg viewBox="0 0 1280 640" aria-hidden="true" className="absolute inset-0 h-full w-full motion-reduce:hidden">
    {streams.flatMap(({ color, points }, stream) => {
      const path = toPath(points);
      const duration = 9 + stream * 1.5;

      return Array.from({ length: LIGHTS_PER_STREAM }, (_, light) => {
        const timing = {
          dur: `${duration}s`,
          begin: `${-((light * duration) / LIGHTS_PER_STREAM + stream)}s`,
          repeatCount: 'indefinite',
        };

        return (
          <g key={`${stream}-${light}`} opacity="0">
            <circle r="11" fill={color} opacity="0.45" />
            <circle r="4.5" fill="#fff" />
            <animateMotion path={path} {...timing} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" {...timing} />
          </g>
        );
      });
    })}
  </svg>
);

export default LightStreams;
