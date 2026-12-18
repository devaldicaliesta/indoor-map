import { PLACEMENT_LIMITS, type Placement, validateRejectReason } from '@indoor/domain';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@indoor/ui';
import { type FormEvent, useState } from 'react';
import { Field } from '../../app/components/field';
import { FormNotice } from '../auth/auth-layout';

export function RejectDialog({
  placement,
  pending,
  error,
  onClose,
  onReject,
}: {
  placement: Placement;
  pending: boolean;
  error: string | null;
  onClose: () => void;
  onReject: (reason: string) => void;
}) {
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const problem = validateRejectReason(reason);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    if (!problem) onReject(reason.trim());
  }

  return (
    <Dialog open onOpenChange={(open) => (open ? null : onClose())}>
      <DialogContent>
        <form className="grid gap-4" onSubmit={submit} noValidate>
          <DialogHeader>
            <DialogTitle>Tolak iklan</DialogTitle>
            <DialogDescription>
              “{placement.title.id}” dari {placement.advertiserName}. Alasannya terlihat oleh Editor
              agar iklan bisa diperbaiki lalu diajukan lagi.
            </DialogDescription>
          </DialogHeader>
          <Field
            id="placement-reject-reason"
            label="Alasan penolakan"
            error={submitted ? (problem ?? undefined) : undefined}
          >
            <textarea
              id="placement-reject-reason"
              rows={3}
              maxLength={PLACEMENT_LIMITS.rejectReason}
              value={reason}
              aria-invalid={submitted && problem ? true : undefined}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-sm border border-ink-muted bg-surface px-3 py-2 text-ink"
            />
          </Field>
          {error ? <FormNotice tone="error">{error}</FormNotice> : null}
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" variant="primary" disabled={pending}>
              {pending ? 'Menolak…' : 'Tolak iklan'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
