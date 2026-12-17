import type { AnalyticsRouteEdges } from '@indoor/domain';
import { describe, expect, it } from 'vitest';
import { createRouteRecorder } from './route-recorder';

const EDGES: AnalyticsRouteEdges = { routeEdges: ['a', 'b'], snapshotVersion: 3 };

function setup(initial: { loading: boolean; currentSeq: number }) {
  const sent: object[] = [];
  const graph = { ...initial };
  const recorder = createRouteRecorder<{ target: string }>({
    send: (event) => sent.push(event),
    loading: () => graph.loading,
    edges: (seq) => (seq === graph.currentSeq ? EDGES : null),
  });
  return { sent, graph, recorder };
}

describe('createRouteRecorder', () => {
  it('graf siap: satu event per permintaan, dengan ruas', () => {
    const { sent, recorder } = setup({ loading: false, currentSeq: 1 });
    recorder.request(1, { target: 'x' });
    recorder.graphChanged();
    recorder.close();
    expect(sent).toEqual([{ target: 'x', ...EDGES }]);
  });

  it('graf dimuat: event menunggu graf lalu dikirim sekali dengan ruas', () => {
    const { sent, graph, recorder } = setup({ loading: true, currentSeq: 1 });
    recorder.request(1, { target: 'x' });
    recorder.graphChanged();
    expect(sent).toEqual([]);
    graph.loading = false;
    recorder.graphChanged();
    recorder.graphChanged();
    recorder.close();
    expect(sent).toEqual([{ target: 'x', ...EDGES }]);
  });

  it('graf gagal dimuat: event tetap dicatat, tanpa ruas', () => {
    const { sent, graph, recorder } = setup({ loading: true, currentSeq: 1 });
    recorder.request(1, { target: 'x' });
    graph.loading = false;
    graph.currentSeq = 0;
    recorder.graphChanged();
    expect(sent).toEqual([{ target: 'x' }]);
  });

  it('permintaan baru selagi graf dimuat: yang lama dicatat tanpa ruas, yang baru menunggu', () => {
    const { sent, graph, recorder } = setup({ loading: true, currentSeq: 2 });
    recorder.request(1, { target: 'x' });
    recorder.request(2, { target: 'y' });
    expect(sent).toEqual([{ target: 'x' }]);
    graph.loading = false;
    recorder.graphChanged();
    expect(sent).toEqual([{ target: 'x' }, { target: 'y', ...EDGES }]);
  });

  it('permintaan tanpa tujuan menutup yang menunggu tanpa membuat event baru', () => {
    const { sent, recorder } = setup({ loading: true, currentSeq: 1 });
    recorder.request(1, { target: 'x' });
    recorder.request(2, null);
    recorder.request(3, null);
    expect(sent).toEqual([{ target: 'x' }]);
  });

  it('pengunjung keluar sebelum graf siap: event dicatat tanpa ruas, sekali', () => {
    const { sent, recorder } = setup({ loading: true, currentSeq: 1 });
    recorder.request(1, { target: 'x' });
    recorder.close();
    recorder.close();
    expect(sent).toEqual([{ target: 'x' }]);
  });

  it('rute yang gagal dihitung dicatat tanpa ruas', () => {
    const { sent, recorder } = setup({ loading: false, currentSeq: 9 });
    recorder.request(1, { target: 'x' });
    expect(sent).toEqual([{ target: 'x' }]);
  });
});
