import { UpdateIcon } from '@radix-ui/react-icons'
import { createRoute } from '@tanstack/react-router'
import { Copy, ExternalLinkIcon } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'

import { epicGamesAccountSettingsURL } from '../../../config/fortnite/links'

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
  CardFooter,
  CardHeader,
} from '../../../components/ui/card'

import { useGetSelectedAccount } from '../../../hooks/accounts'
import { useHandlers } from './-actions'

import { whatIsThis } from '../../../lib/callbacks'
import { parseCustomDisplayName } from '../../../lib/utils'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/account-management/epic-games-settings',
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
              <BreadcrumbPage>{t('options.epic-settings')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Content />
      </>
    )
  },
})

function Content() {
  const { t } = useTranslation(['account-management'])

  const { selected } = useGetSelectedAccount()
  const {
    currentCode,
    isLoading,
    handleGenerateCode,
    handleOpenURL,
    handleCopyCode,
  } = useHandlers()

  const settingsUrl = currentCode
    ? epicGamesAccountSettingsURL(currentCode)
    : undefined

  return (
    <div className="flex flex-grow">
      <div className="flex items-center justify-center w-full">
        <Card className="max-w-lg w-full">
          <CardHeader className="border-b">
            <CardDescription>
              {t('epic-settings.description', {
                defaultValue:
                  'Generate a direct login link to open Epic Games account settings.',
              })}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 pt-6">
            <CardDescription>
              <Trans
                ns="general"
                i18nKey="account-selected"
                values={{
                  name: parseCustomDisplayName(selected),
                }}
              >
                Account selected:{' '}
                <span className="font-bold">
                  {parseCustomDisplayName(selected)}s
                </span>
              </Trans>
            </CardDescription>
            <Button
              className="w-full"
              onClick={handleGenerateCode}
            >
              {isLoading ? (
                <UpdateIcon className="animate-spin" />
              ) : (
                t('epic-settings.form.generate-button')
              )}
            </Button>
          </CardContent>

          {settingsUrl !== undefined && (
            <CardFooter className="gap-2 pt-0">
              <Button
                className="flex-1 space-x-1"
                variant="secondary"
                asChild
              >
                <a
                  href={settingsUrl}
                  title={settingsUrl}
                  onClick={handleOpenURL}
                  onAuxClick={whatIsThis()}
                >
                  <Trans
                    ns="account-management"
                    i18nKey="epic-settings.form.open-button"
                  >
                    <span>Open Account Settings</span>
                    <ExternalLinkIcon size={16} />
                  </Trans>
                </a>
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="shrink-0"
                onClick={handleCopyCode}
                title="Copy link"
                aria-label="Copy link"
              >
                <Copy size={16} />
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  )
}
