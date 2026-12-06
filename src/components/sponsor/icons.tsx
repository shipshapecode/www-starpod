/**
 * The few glyphs the sponsor page needs that Starpod's set doesn't ship,
 * drawn on its grid (24px, 1.75 stroke, round caps) through its own `Svg`, so
 * they take the same gradient on hover as every other icon.
 */
import { Svg, type IconProps } from 'starpod/src/components/icons';

export const ArrowDownIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 5v14m-6-6 6 6 6-6" />
  </Svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </Svg>
);

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const ReplyIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4.5 19.5l1.4-4.2A7.5 7.5 0 1 1 20 11.5Z" />
  </Svg>
);

export const RepostIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m17 3 3 3-3 3" />
    <path d="M4 11V9.5A3.5 3.5 0 0 1 7.5 6H20" />
    <path d="m7 21-3-3 3-3" />
    <path d="M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H4" />
  </Svg>
);

export const LikeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  </Svg>
);

export const ViewsIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 20v-8m7 8V5m7 15v-6" />
  </Svg>
);
