import type { CSSProperties } from 'react';
import {
  siAndroid,
  siBlender,
  siFigma,
  siGithub,
  siJavascript,
  siPython,
  siReact,
  siThreedotjs,
} from 'simple-icons';
import { IconBrandVscode, IconSparkles } from '@tabler/icons-react';

interface TechItem {
  id: string;
  name: string;
  glowColor: string;
  renderIcon: (size: number) => React.ReactNode;
}

function SimpleIconSvg({
  path,
  color,
  size,
  title,
}: {
  path: string;
  color: string;
  size: number;
  title: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      role="img"
      aria-label={title}
    >
      <path d={path} />
    </svg>
  );
}

const UNIFORM_ICON_SIZE = 32;
const UNIFORM_TILE_SIZE = 'w-13 h-13 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px]';

const UPPER_TRACK_ITEMS: TechItem[] = [
  {
    id: 'threejs',
    name: 'Three.js',
    glowColor: 'rgba(186, 230, 253, 0.24)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siThreedotjs.path} color="#F8FAFC" size={s} title="Three.js" />
    ),
  },
  {
    id: 'blender',
    name: 'Blender',
    glowColor: 'rgba(255, 138, 43, 0.28)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siBlender.path} color="#FF8A2B" size={s} title="Blender" />
    ),
  },
  {
    id: 'python',
    name: 'Python',
    glowColor: 'rgba(75, 156, 211, 0.28)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siPython.path} color="#60A5FA" size={s} title="Python" />
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    glowColor: 'rgba(226, 232, 240, 0.24)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siGithub.path} color="#F8FAFC" size={s} title="GitHub" />
    ),
  },
  {
    id: 'ai',
    name: 'AI Tools',
    glowColor: 'rgba(34, 211, 238, 0.28)',
    renderIcon: (s) => (
      <IconSparkles size={s} stroke={1.75} className="text-cyan-300" aria-label="AI Tools" />
    ),
  },
];

const LOWER_TRACK_ITEMS: TechItem[] = [
  {
    id: 'react',
    name: 'React',
    glowColor: 'rgba(97, 218, 251, 0.34)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siReact.path} color="#61DAFB" size={s} title="React" />
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    glowColor: 'rgba(251, 113, 133, 0.32)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siFigma.path} color="#F472B6" size={s} title="Figma" />
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    glowColor: 'rgba(250, 204, 21, 0.3)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siJavascript.path} color="#FACC15" size={s} title="JavaScript" />
    ),
  },
  {
    id: 'vscode',
    name: 'VS Code',
    glowColor: 'rgba(56, 189, 248, 0.32)',
    renderIcon: (s) => (
      <IconBrandVscode size={s} stroke={1.65} className="text-sky-400" aria-label="VS Code" />
    ),
  },
  {
    id: 'android',
    name: 'Android',
    glowColor: 'rgba(61, 220, 132, 0.32)',
    renderIcon: (s) => (
      <SimpleIconSvg path={siAndroid.path} color="#3DDC84" size={s} title="Android" />
    ),
  },
];

function TechBadge({
  item,
  depthLayer,
}: {
  item: TechItem;
  depthLayer: 'back' | 'front';
}) {
  const tileStyle = {
    '--icon-glow': item.glowColor,
  } as CSSProperties;

  const containerClass =
    depthLayer === 'front'
      ? 'glass-tech-tile rounded-2xl'
      : 'glass-tech-tile-depth rounded-2xl';

  return (
    <div
      className="tech-badge group relative flex shrink-0 items-center justify-center"
      style={tileStyle}
    >
      <div
        className={`${containerClass} ${UNIFORM_TILE_SIZE} flex items-center justify-center transition-[border-color,box-shadow,filter] duration-250 ease-out cursor-pointer group-hover:border-white/40 group-hover:brightness-115`}
        title={item.name}
      >
        {item.renderIcon(UNIFORM_ICON_SIZE)}
      </div>

      {/* Hover micro-label (strictly horizontal, zero rotation) */}
      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#021936]/90 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-slate-100 opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
        {item.name}
      </span>
    </div>
  );
}

function MarqueeTrack({
  items,
  duration,
  depthLayer,
}: {
  items: TechItem[];
  duration: string;
  depthLayer: 'back' | 'front';
}) {
  const trackStyle = {
    '--marquee-duration': duration,
  } as CSSProperties;

  return (
    <div className="tech-marquee-wrapper w-full overflow-hidden py-4">
      <div className="tech-marquee-track items-center" style={trackStyle}>
        {[0, 1, 2, 3].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex > 0}
            className="flex shrink-0 items-center gap-12 sm:gap-18 md:gap-24 lg:gap-28 pr-12 sm:pr-18 md:pr-24 lg:pr-28"
          >
            {items.map((item) => (
              <TechBadge key={`${dupIndex}-${item.id}`} item={item} depthLayer={depthLayer} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechStreams() {
  return (
    <>
      {/* Track 1: Top horizontal stream above the portrait (0-deg orientation, straight right-to-left) */}
      <div
        aria-label="Technology stack stream upper"
        className="absolute inset-x-0 top-[9%] sm:top-[9.5%] md:top-[10%] z-[15]"
      >
        <MarqueeTrack items={UPPER_TRACK_ITEMS} duration="44s" depthLayer="back" />
      </div>

      {/* Track 2: Bottom horizontal stream below the background typography (0-deg orientation, straight right-to-left) */}
      <div
        aria-label="Technology stack stream lower"
        className="absolute inset-x-0 bottom-[3.5%] sm:bottom-[4.5%] md:bottom-[5%] z-[30]"
      >
        <MarqueeTrack items={LOWER_TRACK_ITEMS} duration="32s" depthLayer="front" />
      </div>
    </>
  );
}
