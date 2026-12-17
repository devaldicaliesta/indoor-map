import { Input } from '@indoor/ui';
import type { ChangeEvent } from 'react';
import { Field } from '../../app/components/field';
import type { SystemFormErrors, SystemFormValues, SystemTextField } from './system-form-model';
import { Section } from './system-section';

export type SystemSetter = <K extends keyof SystemFormValues>(
  key: K,
) => (value: SystemFormValues[K]) => void;

export type SystemInput = (key: SystemTextField) => {
  id: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  'aria-invalid': boolean | undefined;
  'aria-describedby': string | undefined;
};

export function AnalyticsSettings({
  values,
  errors,
  set,
  input,
}: {
  values: SystemFormValues;
  errors: SystemFormErrors;
  set: SystemSetter;
  input: SystemInput;
}) {
  return (
    <Section
      title="Analitik pengunjung"
      description="Statistik anonim pemakaian Visitor dan Info Point: pencarian, lokasi yang dibuka, rute, sumber kunjungan, bahasa, dan jenis perangkat. Tanpa alamat IP atau identitas pengunjung; data tetap di server ini. Pengunjung bisa menolak lewat pemberitahuan di Visitor."
    >
      <label className="col-span-2 flex items-center gap-2">
        <input
          type="checkbox"
          checked={values.analyticsEnabled}
          onChange={(e) => set('analyticsEnabled')(e.target.checked)}
          className="size-4 accent-ink"
        />
        Aktifkan analitik pengunjung
      </label>
      {(['analyticsNoticeId', 'analyticsNoticeEn'] as const).map((key) => (
        <div key={key} className="col-span-2">
          <Field
            id={key}
            label={
              key === 'analyticsNoticeId'
                ? 'Teks pemberitahuan privasi (Indonesia)'
                : 'Teks pemberitahuan privasi (English)'
            }
            error={errors[key]}
          >
            <textarea
              id={key}
              rows={2}
              maxLength={500}
              value={values[key]}
              onChange={(e) => set(key)(e.target.value)}
              aria-invalid={errors[key] ? true : undefined}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              className="w-full rounded-sm border border-line bg-surface px-3 py-2"
            />
          </Field>
        </div>
      ))}
      <Field
        id="analyticsRawRetentionDays"
        label="Masa simpan data mentah (hari)"
        hint="7–365 hari. Bawaan 90 hari. Setelah itu hanya ringkasan harian yang tersisa."
        error={errors.analyticsRawRetentionDays}
      >
        <Input {...input('analyticsRawRetentionDays')} inputMode="numeric" className="font-mono" />
      </Field>
      <Field
        id="analyticsDailyRetentionDays"
        label="Masa simpan ringkasan harian (hari)"
        hint="30–3650 hari. Bawaan 730 hari (dua tahun)."
        error={errors.analyticsDailyRetentionDays}
      >
        <Input
          {...input('analyticsDailyRetentionDays')}
          inputMode="numeric"
          className="font-mono"
        />
      </Field>
      <Field
        id="analyticsMinGroupSize"
        label="Ambang anonimitas data keramaian"
        hint="3–50. Bawaan 5. Angka keramaian di bawah ambang ini tidak ditampilkan dan tidak diekspor, agar pengunjung tidak bisa ditebak dari hitungan kecil."
        error={errors.analyticsMinGroupSize}
      >
        <Input {...input('analyticsMinGroupSize')} inputMode="numeric" className="font-mono" />
      </Field>
    </Section>
  );
}
