import type { EditorTool } from '@indoor/map-core';

export interface EditorAccess {
  map: boolean;
  routes: boolean;
}

const ROUTE_TOOLS: ReadonlySet<EditorTool> = new Set<EditorTool>(['path', 'connector']);

export function toolAllowed(tool: EditorTool, access: EditorAccess): boolean {
  if (tool === 'select') return true;
  return ROUTE_TOOLS.has(tool) ? access.routes : access.map;
}

export function canEditAny(access: EditorAccess): boolean {
  return access.map || access.routes;
}
