import type { VBucksTrackerAccount } from '../core/vbucks-tracker'

import { ipcRenderer } from 'electron'

export function vbucksTrackerCheck(
  accountIds: Array<string>,
): Promise<Array<VBucksTrackerAccount>> {
  return ipcRenderer.invoke('vbucks-tracker:check', accountIds)
}
