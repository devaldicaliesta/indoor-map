import {
  checkLabels,
  DEFAULT_LABELS,
  LABEL_TERMS,
  type LabelLanguage,
  type LabelProblems,
  type LabelsInput,
  type LabelTerm,
  labelsInput,
  MAX_LABEL_LENGTH,
  type VenueId,
  type VenueLabels,
} from '@indoor/domain';
import { Button, Input, Skeleton, toast } from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { useCan } from '../../../app/auth/can';
import { Field } from '../../../app/components/field';
import { FormNotice } from '../../auth/auth-layout';
import { useDisplaySettings, useSaveDisplaySettings } from '../display/queries';

const LANGUAGE_NAMES: Record<LabelLanguage, string> = { id: 'Indonesia', en: 'Inggris' };
const TOO_LONG = `Maksimal ${MAX_LABEL_LENGTH} karakter.`;

function TermFields({
  term,
  values,
  problems,
  disabled,
  onChange,
}: {
  term: LabelTerm;
  values: Record<LabelLanguage, string>;
  problems: LabelProblems[LabelTerm];
  disabled: boolean;
  onChange: (language: LabelLanguage, value: string) => void;
}) {
  return (
    <fieldset className="grid gap-3 rounded-lg border border-line p-4">
      <legend className="px-1 font-bold">{DEFAULT_LABELS[term].id}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {(['id', 'en'] as const).map((language) => {
          const id = `label-${term}-${language}`;
          return (
            <Field
              key={language}
              id={id}
              label={`Bahasa ${LANGUAGE_NAMES[language]}`}
              hint={`Kosong = ${DEFAULT_LABELS[term][language]}.`}
              error={problems?.[language] ? TOO_LONG : undefined}
            >
              <Input
                id={id}
                value={values[language]}
                placeholder={DEFAULT_LABELS[term][language]}
                disabled={disabled}
                aria-invalid={problems?.[language] ? true : undefined}
                aria-describedby={problems?.[language] ? `${id}-error` : `${id}-hint`}
                onChange={(event) => onChange(language, event.target.value)}
              />
            </Field>
          );
        })}
      </div>
    </fieldset>
  );
}

function LabelsForm({ venueId, labels }: { venueId: VenueId; labels: VenueLabels }) {
  const canEdit = useCan('settings.edit');
  const [values, setValues] = useState<LabelsInput>(() => labelsInput(labels));
  const [problems, setProblems] = useState<LabelProblems>({});
  const save = useSaveDisplaySettings(venueId);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = checkLabels(values);
    setProblems(result.ok ? {} : result.problems);
    if (!result.ok) return;
    save.mutate(
      { labels: result.value },
      {
        onSuccess: (saved) => {
          setValues(labelsInput(saved.labels));
          toast.success('Label istilah disimpan. Terbitkan peta agar tampil di Visitor.');
        },
      },
    );
  }

  return (
    <form className="grid max-w-2xl gap-5" onSubmit={submit} noValidate>
      <p className="text-ink-muted text-sm">
        Nama menu dan istilah untuk venue ini di Admin dan Visitor, misalnya “Lokasi” menjadi “Ruang
        &amp; Layanan”. Kosongkan untuk memakai istilah bawaan.
      </p>
      {LABEL_TERMS.map((term) => (
        <TermFields
          key={term}
          term={term}
          values={values[term]}
          problems={problems[term]}
          disabled={!canEdit}
          onChange={(language, value) =>
            setValues((v) => ({ ...v, [term]: { ...v[term], [language]: value } }))
          }
        />
      ))}
      {save.error ? <FormNotice tone="error">{save.error.message}</FormNotice> : null}
      {canEdit ? (
        <Button
          type="submit"
          variant="primary"
          className="justify-self-start"
          disabled={save.isPending}
        >
          {save.isPending ? 'Menyimpan…' : 'Simpan label'}
        </Button>
      ) : null}
    </form>
  );
}

export function LabelsPanel({ venueId }: { venueId: VenueId }) {
  const settings = useDisplaySettings(venueId);
  if (settings.isPending) return <Skeleton className="h-96 w-full" />;
  if (settings.error) return <p className="text-danger">{settings.error.message}</p>;
  return <LabelsForm key={venueId} venueId={venueId} labels={settings.data.labels} />;
}
