import {
  COLOR_KINDS,
  type ColorKind,
  DEFAULT_FLOOR_STACK,
  type DisplayMode,
  type DisplaySettings,
  type DisplaySettingsPatch,
  FLOOR_STACK_GAP_MAX_M,
  type FloorStack,
  HEIGHT_KINDS,
  type HeightInputProblem,
  type HeightKind,
  HexColorSchema,
  parseHeightInput,
} from '@indoor/domain';

/** Isian formulir Pengaturan → Tampilan; tinggi berupa teks agar koma desimal diterima. */
export interface DisplayFormValues {
  defaultMode: DisplayMode;
  heights: Record<HeightKind, string>;
  /** Kosong = warna bawaan aplikasi. */
  colors: Record<ColorKind, string>;
  /** Jarak antarlantai berupa teks seperti tinggi; kepekatan dari daftar pilihan. */
  stack: { enabled: boolean; gapM: string; opacity: number };
}

export type DisplayFormErrors = Partial<Record<HeightKind | ColorKind | 'stackGap', string>>;

const number = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2, useGrouping: false });

export function toFormValues(settings: DisplaySettings): DisplayFormValues {
  const heights = Object.fromEntries(
    HEIGHT_KINDS.map((kind) => {
      const value = settings.heights[kind];
      return [kind, value === undefined ? '' : number.format(value)];
    }),
  ) as Record<HeightKind, string>;
  const colors = Object.fromEntries(
    COLOR_KINDS.map((kind) => [kind, settings.colors[kind] ?? '']),
  ) as Record<ColorKind, string>;
  const stack = {
    enabled: settings.stack.enabled,
    gapM: number.format(settings.stack.gapM),
    opacity: settings.stack.opacity,
  };
  return { defaultMode: settings.defaultMode, heights, colors, stack };
}

/** Jarak antarlantai dalam meter, atau `null` bila isian tidak sah. */
function stackGap(value: string): number | null {
  const parsed = parseHeightInput(value);
  if (!parsed.ok || parsed.value === null || parsed.value > FLOOR_STACK_GAP_MAX_M) return null;
  return parsed.value;
}

const HEIGHT_MESSAGES: Record<HeightInputProblem, string> = {
  not_number: 'Isi angka dalam meter, misalnya 4 atau 3,5.',
  negative: 'Tinggi tidak boleh negatif.',
  too_high: 'Tinggi maksimal 100 m.',
};

export function validate(values: DisplayFormValues): DisplayFormErrors {
  const errors: DisplayFormErrors = {};
  for (const kind of HEIGHT_KINDS) {
    const parsed = parseHeightInput(values.heights[kind]);
    if (!parsed.ok) errors[kind] = HEIGHT_MESSAGES[parsed.problem];
  }
  for (const kind of COLOR_KINDS) {
    const color = values.colors[kind].trim();
    if (color && !HexColorSchema.safeParse(color).success) {
      errors[kind] = 'Warna harus berformat #rrggbb, misalnya #ffe9a8.';
    }
  }
  if (values.stack.enabled && stackGap(values.stack.gapM) === null) {
    errors.stackGap = `Isi jarak 0 sampai ${FLOOR_STACK_GAP_MAX_M} m, misalnya 2 atau 1,5.`;
  }
  return errors;
}

/** Tinggi/warna kosong tidak disimpan sehingga memakai bawaan aplikasi. Panggil setelah `validate`. */
export function toPatch(
  values: DisplayFormValues,
  /** Jarak tersimpan; dipakai bila lantai bertumpuk mati dan isian jaraknya tidak sah. */
  savedGapM: number = DEFAULT_FLOOR_STACK.gapM,
): Required<Omit<DisplaySettingsPatch, 'camera' | 'branding' | 'labels' | 'entrances'>> {
  const heights: DisplaySettings['heights'] = {};
  for (const kind of HEIGHT_KINDS) {
    const parsed = parseHeightInput(values.heights[kind]);
    if (parsed.ok && parsed.value !== null) heights[kind] = parsed.value;
  }
  const colors: DisplaySettings['colors'] = {};
  for (const kind of COLOR_KINDS) {
    const color = values.colors[kind].trim().toLowerCase();
    if (HexColorSchema.safeParse(color).success) colors[kind] = color;
  }
  const stack: FloorStack = {
    enabled: values.stack.enabled,
    // Jarak tidak sah saat lantai bertumpuk mati tidak menghalangi simpan; jarak tersimpan dipakai.
    gapM: stackGap(values.stack.gapM) ?? savedGapM,
    opacity: values.stack.opacity,
  };
  return { defaultMode: values.defaultMode, heights, colors, stack };
}
