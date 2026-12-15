import type { CustomizableMenuSettings } from '../../types/settings'

import { immer } from 'zustand/middleware/immer'
import { create } from 'zustand'

export type CustomizableMenuSettingsState = {
  data: CustomizableMenuSettings

  syncMenuOptions: (data: CustomizableMenuSettings) => void
  updateMenuOption: (
    key: keyof CustomizableMenuSettings,
  ) => (visibility: boolean) => void
}

export const customizableMenuSettingsRelations: Record<
  keyof Pick<
    CustomizableMenuSettings,
    | 'currentAlerts'
    | 'stwOperations'
    | 'accountManagement'
    | 'advancedMode'
    | 'myAccounts'
  >,
  Array<
    keyof Omit<
      CustomizableMenuSettings,
      | 'currentAlerts'
      | 'stwOperations'
      | 'accountManagement'
      | 'advancedMode'
      | 'myAccounts'
    >
  >
> = {
  currentAlerts: [],
  stwOperations: [
    'vbucksTracker',
    'dailyQuests',
    'stwShop',
    'party',
    'autoKick',
    'taxiService',
    'homebaseName',
    'xpBoosts',
    'unlock',
  ],
  accountManagement: [
    'vbucksInformation',
    'friendsManagement',
    'customStatus',
    'redeemCodes',
    'devicesAuth',
    'epicGamesSettings',
    'eula',
  ],
  advancedMode: [
    'gamesLauncher',
    'explorerProfiles',
    'accountInspector',
    'matchmakingTrack',
    'worldInfo',
    'keyboardBindings',
  ],
  myAccounts: ['authorizationCode', 'removeAccount'],
}

export const useCustomizableMenuSettingsStore =
  create<CustomizableMenuSettingsState>()(
    immer((set) => ({
      data: {},

      syncMenuOptions: (data) => {
        set({ data })
      },
      updateMenuOption: (key) => (visibility) => {
        set((state) => {
          state.data[key] = visibility

          window.electronAPI.customizableMenuDataUpdate(key, visibility)
        })
      },
    })),
  )
