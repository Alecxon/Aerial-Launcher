import { createRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { Route as RootRoute } from '../../__root'

import { HomeBreadcrumb } from '../../../components/navigations/breadcrumb/home'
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
  CardHeader,
} from '../../../components/ui/card'
import { Combobox } from '../../../components/ui/extended/combobox'
// import { Label } from '../../../components/ui/label'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../../components/ui/tabs'
import { GoToTop } from '../../../components/go-to-top'

import { FriendsSection } from './-sections/-friends'
import { IncomingSection } from './-sections/-incoming'
import { OutgoingSection } from './-sections/-outgoing'
import { BlocklistSection } from './-sections/-blocklist'
import { FindPlayer } from './-sections/-find-player'

import { useCustomizableMenuSettingsVisibility } from '../../../hooks/settings'
import { useAccountSelector, useFriendsActions } from './-hooks'

import { cn } from '../../../lib/utils'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/account-management/friends-management',
  component: () => {
    const { t } = useTranslation(['sidebar'], {
      keyPrefix: 'account-management',
    })

    return (
      <>
        <Breadcrumb>
          <BreadcrumbList>
            <HomeBreadcrumb />
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('title')}</BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {t('options.friends-management')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Content />
      </>
    )
  },
})

function Content() {
  const { t } = useTranslation(['account-management', 'general'])

  const {
    accountSelectorIsDisabled,
    currentSelection,
    data,
    options,
    selected,
    customFilter,
    onChangeSelections,
    onSelectItem,
  } = useAccountSelector()
  const { isLoading, getFriendsSummary } = useFriendsActions()
  const { getMenuOptionVisibility } =
    useCustomizableMenuSettingsVisibility()

  const hasAnyFriendsData =
    data.friends.length > 0 ||
    data.incoming.length > 0 ||
    data.outgoing.length > 0 ||
    data.blocklist.length > 0

  return (
    <>
      <div className="flex flex-grow">
        <div
          className={cn(
            'flex flex-col gap-5 items-center w-full',
            hasAnyFriendsData ? 'mb-14' : 'justify-center',
          )}
        >
          <Card className="max-w-lg w-full">
            <CardHeader className="border-b">
              <CardDescription>
                Manage friends, requests, and blocked players for the selected
                account.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex gap-2 items-center">
                <div className="flex-1 min-w-0">
                  <Combobox
                    className="max-w-full"
                    emptyPlaceholder={t('form.accounts.no-options', {
                      ns: 'general',
                    })}
                    emptyContent={t('form.accounts.search-empty', {
                      ns: 'general',
                    })}
                    placeholder={t('form.accounts.select', {
                      ns: 'general',
                    })}
                    placeholderSearch={t('form.accounts.placeholder', {
                      ns: 'general',
                      context: !getMenuOptionVisibility('showTotalAccounts')
                        ? 'private'
                        : undefined,
                      total: options.length,
                    })}
                    options={options}
                    value={currentSelection}
                    customFilter={customFilter}
                    onChange={onChangeSelections}
                    onSelectItem={onSelectItem}
                    emptyContentClassname="py-6 text-center text-sm"
                    disabled={accountSelectorIsDisabled}
                    disabledItem={accountSelectorIsDisabled}
                    inputSearchIsDisabled={accountSelectorIsDisabled}
                    hideInputSearchWhenOnlyOneOptionIsAvailable
                    hideSelectorOnSelectItem
                  />
                </div>
                <Button
                  className="shrink-0"
                  variant="default"
                  onClick={getFriendsSummary}
                  disabled={!selected || isLoading}
                >
                  Get Friends List
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="max-w-lg w-full">
            <Tabs
              className={cn('max-w-lg', '[&_.tab-content]:mt-4')}
              defaultValue={'friends'}
            >
              <TabsList
                className="flex w-full"
                id="friends-navigation-tab"
              >
                <TabsTrigger
                  className="flex-auto px-2 text-xs"
                  value={'friends'}
                >
                  Friends{data.friends.length > 0 ? ` (${data.friends.length})` : ''}
                </TabsTrigger>
                <TabsTrigger
                  className="flex-auto px-2 text-xs"
                  value={'incoming'}
                >
                  Incoming{data.incoming.length > 0 ? ` (${data.incoming.length})` : ''}
                </TabsTrigger>
                <TabsTrigger
                  className="flex-auto px-2 text-xs"
                  value={'outgoing'}
                >
                  Outgoing{data.outgoing.length > 0 ? ` (${data.outgoing.length})` : ''}
                </TabsTrigger>
                <TabsTrigger
                  className="flex-auto px-2 text-xs"
                  value={'blocklist'}
                >
                  Blocklist{data.blocklist.length > 0 ? ` (${data.blocklist.length})` : ''}
                </TabsTrigger>
                <TabsTrigger
                  className="flex-auto px-2 text-xs"
                  value={'search'}
                >
                  Search
                </TabsTrigger>
              </TabsList>
              <TabsContent
                className="tab-content"
                value={'friends'}
              >
                <FriendsSection data={data.friends} />
              </TabsContent>
              <TabsContent
                className="tab-content"
                value={'incoming'}
              >
                <IncomingSection data={data.incoming} />
              </TabsContent>
              <TabsContent
                className="tab-content"
                value={'outgoing'}
              >
                <OutgoingSection data={data.outgoing} />
              </TabsContent>
              <TabsContent
                className="tab-content"
                value={'blocklist'}
              >
                <BlocklistSection data={data.blocklist} />
              </TabsContent>
              <TabsContent
                className="tab-content"
                value={'search'}
              >
                <FindPlayer />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <GoToTop containerId="friends-navigation-tab" />
    </>
  )
}
