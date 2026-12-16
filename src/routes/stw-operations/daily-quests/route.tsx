import type { SelectOptionGroup } from '../../../components/ui/third-party/extended/input-tags'

import { Cross2Icon, UpdateIcon } from '@radix-ui/react-icons'
import { createRoute } from '@tanstack/react-router'
import { Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import dailyQuestsTotal from '../../../data/dailiy-quests.json'
import questRewards from '../../../data/quest-rewards.json'

import { Route as RootRoute } from '../../__root'

import { HomeBreadcrumb } from '../../../components/navigations/breadcrumb/home'
import { AccountSelectors } from '../../../components/selectors/accounts'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../../../components/ui/breadcrumb'
import { Button } from '../../../components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from '../../../components/ui/card'
import { Switch } from '../../../components/ui/switch'
import { InputTags } from '../../../components/ui/third-party/extended/input-tags'
import { GoToTop } from '../../../components/go-to-top'

import { parseResource } from '../../../lib/parsers/resources'
import { cn, parseCustomDisplayName } from '../../../lib/utils'

import { useDailyQuestsData } from './-hooks'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/stw-operations/daily-quests',
  component: () => {
    const { t } = useTranslation(['sidebar'])

    return (
      <>
        <Breadcrumb>
          <BreadcrumbList>
            <HomeBreadcrumb />
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('stw-operations.title')}</BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {t('stw-operations.options.daily-quests')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Content />
      </>
    )
  },
})

/**
 * Sections of the "quests to replace" selector
 */
const questSections = [
  'scouting',
  'destroy',
  'extermination',
  'specialist',
  'survivors',
  'others',
] as const

function getQuestSection(questKey: string): (typeof questSections)[number] {
  if (questKey.startsWith('daily_discovery')) {
    return 'scouting'
  }

  if (questKey.startsWith('daily_destroy')) {
    return 'destroy'
  }

  if (questKey.startsWith('daily_huskextermination')) {
    return 'extermination'
  }

  if (questKey.startsWith('daily_mission_specialist')) {
    return 'specialist'
  }

  if (questKey === 'daily_partyof50' || questKey === 'daily_high_priority') {
    return 'survivors'
  }

  return 'others'
}

type QuestReward = {
  quantity: number
  questTemplateId: string
  templateId: string
}

function getQuestReward(templateId: string, founder: boolean) {
  const rewards =
    (questRewards as unknown as Record<string, Array<QuestReward>>)[
      templateId
    ] ?? []
  const mtx = rewards.find(
    (reward) =>
      reward.templateId.toLowerCase() === 'accountresource:currency_mtxswap',
  )

  if (!mtx) {
    return null
  }

  // Founders get V-Bucks, everyone else the same amount of X-Ray Tickets
  return parseResource({
    key: founder
      ? 'AccountResource:currency_mtxswap'
      : 'AccountResource:currency_xrayllama',
    quantity: mtx.quantity,
  })
}

function Content() {
  const { t } = useTranslation(['stw-operations', 'general'])

  const {
    accounts,
    accountList,
    automation,
    claimButtonIsDisabled,
    dailyQuests,
    fetchButtonIsDisabled,
    isClaiming,
    isLoading,
    parsedSelectedAccounts,
    parsedSelectedTags,
    rerollIsDisabled,
    rerollingQuest,
    tags,

    dailyQuestsUpdateAccounts,
    dailyQuestsUpdateTags,
    handleClaim,
    handleFetch,
    handleReroll,
  } = useDailyQuestsData()

  return (
    <>
      <div className="flex flex-grow mb-10">
        <div
          className={cn(
            'flex flex-col gap-5 items-center w-full',
            dailyQuests.length === 0 && 'justify-center',
          )}
        >
          <Card className="max-w-lg w-full">
            <CardHeader className="border-b">
              <CardDescription>
                {t('daily-quests.description')}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 pt-6">
              <AccountSelectors
                accounts={{
                  options: accounts,
                  value: parsedSelectedAccounts,
                }}
                tags={{
                  options: tags,
                  value: parsedSelectedTags,
                }}
                onUpdateAccounts={dailyQuestsUpdateAccounts}
                onUpdateTags={dailyQuestsUpdateTags}
              />
            </CardContent>
            <CardFooter className="gap-2.5 grid grid-cols-1 sm:grid-cols-2">
              <Button
                className="w-full"
                onClick={handleFetch}
                disabled={fetchButtonIsDisabled}
                id="load-dailies-button"
              >
                {isLoading ? (
                  <UpdateIcon className="animate-spin" />
                ) : (
                  t('daily-quests.form.submit-button')
                )}
              </Button>
              <Button
                className="w-full"
                variant="secondary"
                onClick={handleClaim}
                disabled={claimButtonIsDisabled}
              >
                {isClaiming ? (
                  <UpdateIcon className="animate-spin" />
                ) : (
                  t('daily-quests.form.claim-button')
                )}
              </Button>
            </CardFooter>
          </Card>

          {dailyQuests.length > 0 && (
            <div className="grid gap-4 max-w-lg w-full">
              {dailyQuests.map((account) => {
                const accountData = accountList[account.accountId]
                const displayName = accountData
                  ? parseCustomDisplayName(accountData)
                  : account.accountId

                return (
                  <article
                    key={account.accountId}
                    className="bg-muted/10 border flex flex-col min-w-0 rounded-lg"
                  >
                    <div className="bg-muted-foreground/5 border-b flex gap-2 items-center justify-between px-3 py-2">
                      <h4 className="font-semibold text-sm truncate">
                        {displayName}
                      </h4>
                      <span className="shrink-0 text-[11px] text-muted-foreground">
                        {t('daily-quests.list.rerolls', {
                          count: account.rerolls,
                        })}
                      </span>
                    </div>

                          <div className="p-2 space-y-1">
                            {account.errorMessage ? (
                              <div className="px-1.5 py-1 text-red-400 text-xs">
                                {account.errorMessage}
                              </div>
                            ) : account.quests.length <= 0 ? (
                              <div className="px-1.5 py-1 text-muted-foreground text-xs">
                                {t('daily-quests.list.no-quests')}
                              </div>
                            ) : (
                              account.quests.map((quest) => {
                                const isRerolling =
                                  rerollingQuest?.accountId ===
                                    account.accountId &&
                                  rerollingQuest?.questId === quest.questId
                                const questKey = quest.templateId
                                  .replace(/^Quest:/i, '')
                                  .toLowerCase()
                                const reward = getQuestReward(
                                  quest.templateId,
                                  account.founder ?? false,
                                )
                                const isUnwanted =
                                  automation?.replaceQuests.includes(
                                    questKey,
                                  ) ?? false
                                const total = (
                                  dailyQuestsTotal as Record<string, number>
                                )[questKey]

                                return (
                                  <div
                                    key={quest.questId}
                                    className={cn(
                                      'flex gap-2.5 items-center px-1.5 py-1 rounded-md',
                                      isUnwanted && 'bg-red-500/5',
                                    )}
                                  >
                                    <div
                                      className="flex flex-1 gap-1.5 items-center min-w-0"
                                      title={quest.templateId}
                                    >
                                      <p className="font-medium min-w-0 text-xs truncate">
                                        {t(`daily-quests.quests.${questKey}`, {
                                          defaultValue: quest.name,
                                        })}
                                      </p>
                                      {total !== undefined && (
                                        <span className="shrink-0 tabular-nums text-[11px] text-muted-foreground">
                                          [{Math.min(quest.progress, total)}/
                                          {total}]
                                        </span>
                                      )}
                                    </div>

                                    {reward && (
                                      <span className="flex gap-1 items-center shrink-0 text-[11px] text-muted-foreground">
                                        <img
                                          src={reward.imgUrl}
                                          className="size-4"
                                          alt=""
                                        />
                                        {reward.quantity}
                                      </span>
                                    )}

                                    <Button
                                      className="h-7 px-2.5 shrink-0 text-xs"
                                      size="sm"
                                      variant="secondary"
                                      disabled={
                                        rerollIsDisabled ||
                                        account.rerolls <= 0
                                      }
                                      onClick={() =>
                                        handleReroll(
                                          account.accountId,
                                          quest.questId,
                                        )
                                      }
                                    >
                                      {isRerolling ? (
                                        <UpdateIcon className="animate-spin size-3.5" />
                                      ) : (
                                        t('daily-quests.form.replace-button')
                                      )}
                                    </Button>
                                  </div>
                                )
                              })
                            )}
                          </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <GoToTop containerId="load-dailies-button" />
    </>
  )
}

export function AutoDailiesContent() {
  const { t } = useTranslation(['stw-operations', 'general'])

  const {
    accounts,
    automation,
    parsedSelectedAccounts,
    parsedSelectedTags,
    tags,

    dailyQuestsUpdateAccounts,
    dailyQuestsUpdateTags,
    handleUpdateReplaceQuests,
    updateAutomation,
  } = useDailyQuestsData()

  const questOption = (questKey: string) => ({
    label: t(`daily-quests.quests.${questKey}`),
    value: questKey,
  })
  const replaceQuests = automation?.replaceQuests ?? []
  // Selected quests leave the menu and show up in the list below it
  const replaceQuestGroups: Array<SelectOptionGroup> = questSections
    .map((section) => ({
      label: t(`daily-quests.automation.sections.${section}`),
      options: Object.keys(dailyQuestsTotal)
        .filter(
          (questKey) =>
            getQuestSection(questKey) === section &&
            !replaceQuests.includes(questKey),
        )
        .map(questOption),
    }))
    .filter((group) => group.options.length > 0)

  return (
    <div className="flex flex-grow">
      <div className="flex items-start justify-center w-full">
        <Card className="max-w-lg w-full">
          <CardHeader className="border-b">
            <CardDescription>
              {t('daily-quests.automation.description')}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid gap-4">
              <AccountSelectors
                accounts={{
                  options: accounts,
                  value: parsedSelectedAccounts,
                }}
                tags={{
                  options: tags,
                  value: parsedSelectedTags,
                }}
                onUpdateAccounts={dailyQuestsUpdateAccounts}
                onUpdateTags={dailyQuestsUpdateTags}
              />
            </div>
            <div className="border-t pt-4 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="pr-5">
                  {t('daily-quests.automation.auto-claim')}
                </span>
                <Switch
                  checked={automation?.autoClaim ?? false}
                  disabled={!automation}
                  onCheckedChange={(checked) =>
                    updateAutomation({ autoClaim: checked })
                  }
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="pr-5">
                  {t('daily-quests.automation.auto-replace')}
                </span>
                <Switch
                  checked={automation?.autoReplace ?? false}
                  disabled={!automation}
                  onCheckedChange={(checked) =>
                    updateAutomation({ autoReplace: checked })
                  }
                />
              </div>
              {automation?.autoReplace && (
                <div className="space-y-2">
                  <InputTags
                    placeholder={t('daily-quests.automation.replace-list')}
                    options={replaceQuestGroups}
                    value={[]}
                    onChange={(values) =>
                      handleUpdateReplaceQuests([
                        ...replaceQuests,
                        ...values.map(({ value }) => value),
                      ])
                    }
                  />
                  {replaceQuests.length > 0 && (
                    <ul className="border divide-y rounded-md">
                      {replaceQuests.map((questKey) => (
                        <li
                          key={questKey}
                          className="flex gap-2 items-center justify-between px-3 py-1.5"
                        >
                          <span className="min-w-0 text-red-400 text-xs truncate">
                            {t(`daily-quests.quests.${questKey}`)}
                          </span>
                          <button
                            type="button"
                            className="flex-shrink-0 hover:text-red-400 rounded text-muted-foreground transition-colors"
                            title={t('daily-quests.automation.remove')}
                            onClick={() =>
                              handleUpdateReplaceQuests(
                                replaceQuests.filter((key) => key !== questKey),
                              )
                            }
                          >
                            <Cross2Icon className="size-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              <p className="flex gap-1.5 items-center text-muted-foreground text-xs">
                <Info className="shrink-0 size-3.5" />
                <span>{t('daily-quests.automation.pin-note')}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
