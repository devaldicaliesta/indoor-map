import { createPlacementTracker } from './placement-tracker';
import { subscribePrivacy } from './tracker';

const tracker = createPlacementTracker(() => window.sessionStorage);

export const setPlacementSink = tracker.setSink;
export const placementViewed = tracker.viewed;
export const placementClicked = tracker.clicked;
export const resetPlacementViews = tracker.resetViews;

// Tayang yang menunggu terjadi sebelum pilihan ini (juga saat masih menolak): tidak dikirim
// belakangan setelah pengunjung berubah pikiran.
subscribePrivacy(tracker.dropPending);
