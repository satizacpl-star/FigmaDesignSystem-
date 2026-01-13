/**
 * Shared Types for Design System Plugin
 *
 * No `any` usage. Keep models explicit and serializable.
 */

export type Platform = 'web' | 'mobile';

export type Mode = 'light' | 'dark' | 'high-contrast' | string;
export type Density = 'comfortable' | 'compact' | string;

export interface Meta {
  name: string;
  version?: string;
  platform: Platform;
  mode?: Mode;
  density?: Density;
  createdAt?: string;
  updatedAt?: string;
  description?: string;
}

/**
 * Base token item common fields
 */
export interface TokenBase {
  /**
   * canonical token name relative to its group, e.g. "primary/500" or "text/primary"
   * Consumers should combine group + name to form a fully-qualified token key.
   */
  name: string;

  /**
   * human readable description
   */
  description?: string;

  /**
   * mark token deprecated (still present but discouraged)
   */
  deprecated?: boolean;

  /**
   * optional alias references (strings that reference other tokens, must be resolved by resolveAliases)
   * example: "{colors/primary/500}" or "colors/neutral/100"
   */
  alias?: string | string[];
}

/* ---------------------------
   Concrete token payload shapes
   --------------------------- */

export interface ColorToken extends TokenBase {
  type: 'color';
  value: string; // hex (#RRGGBB / #RGB / #RRGGBBAA) or rgba() accepted in validation
  /**
   * optional numeric weight or shade key (e.g., 50,100,200) encoded in name is preferred
   */
  metadata?: {
    role?: string; // primary, secondary, neutral, success, warning, danger, info
  };
}

export interface TypographyToken extends TokenBase {
  type: 'typography';
  family?: string;
  size: number; // px
  lineHeight?: number; // px or unitless
  weight?: number;
  letterSpacing?: number; // px
  // semantic role: display, h1, body, caption, etc.
  role?: string;
}

export interface SpacingToken extends TokenBase {
  type: 'spacing';
  value: number; // px
}

export interface SizeToken extends TokenBase {
  type: 'size';
  value: number; // px
}

export interface RadiusToken extends TokenBase {
  type: 'radius';
  value: number; // px
}

export interface GradientStop {
  color: string;
  position: number; // 0..100
}

export interface GradientToken extends TokenBase {
  type: 'gradient';
  angle: number; // degrees
  stops: GradientStop[];
  animate?: boolean;
}

export interface BreakpointToken extends TokenBase {
  type: 'breakpoint';
  width: number; // px
  cols: number;
  gutter: number; // px
  colWidth?: number; // optional px
}

export interface MotionToken extends TokenBase {
  type: 'motion';
  duration: number; // ms
  easing?: string;
}

export interface IconToken extends TokenBase {
  type: 'icon';
  size: number; // px
  stroke?: number; // px
}

export interface ElevationToken extends TokenBase {
  type: 'elevation';
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number; // 0..1
}

/**
 * Union of all token item types
 */
export type TokenItem =
  | ColorToken
  | TypographyToken
  | SpacingToken
  | SizeToken
  | RadiusToken
  | GradientToken
  | BreakpointToken
  | MotionToken
  | IconToken
  | ElevationToken;

/**
 * A TokenGroup groups related TokenItems by category.
 * Example: group.name = 'colors', items = [{ name: 'brand/500', ...}, ...]
 */
export interface TokenGroup {
  /**
   * canonical group name such as 'colors', 'typography', 'spacing', 'misc/sizes'
   */
  name: string;
  /**
   * semantic type for the group, used for validation and mapping
   */
  type:
    | 'color'
    | 'typography'
    | 'spacing'
    | 'size'
    | 'radius'
    | 'gradient'
    | 'breakpoint'
    | 'motion'
    | 'icon'
    | 'elevation'
    | 'misc';
  items: TokenItem[];
}

/**
 * Canonical Token Document produced by the domain pipeline.
 * Deterministic: items are expected to be sorted by group then name.
 */
export interface TokenDoc {
  meta: Meta;
  groups: TokenGroup[];
}

/* ---------------------------
   Validation result shapes
   --------------------------- */

export type Severity = 'info' | 'warning' | 'error';

export interface ValidationIssue {
  path: string; // e.g., "groups.colors.items.brand/500"
  message: string;
  severity: Severity;
  code?: string; // machine-readable code for rule (e.g., "HEX_INVALID", "DUPLICATE_NAME")
}

export interface ValidationResult {
  ok: boolean;
  issues: ValidationIssue[];
}

/* ---------------------------
   Messaging helper types (lightweight)
   --------------------------- */

export interface CommandResult {
  ok: boolean;
  errors: string[];
  warnings: string[];
  stats?: Record<string, number>;
  payload?: unknown;
}
