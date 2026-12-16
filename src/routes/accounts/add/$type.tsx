import { createRoute, useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useMemo } from 'react'

import { Route as RootRoute } from '../../__root'

import { HomeBreadcrumb } from '../../../components/navigations/breadcrumb/home'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../../../components/ui/breadcrumb'
import { Tabs, TabsList, TabsTrigger } from '../../../components/ui/tabs'

import { AuthorizationCodePage } from './(authorization-code)/-page'
import { DeviceAuthPage } from './(device-auth)/-page'
import { ExchangeCodePage } from './(exchange-code)/-page'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/accounts/add/$type',
  component: ComponentRoute,
})

function ComponentRoute() {
  const { t, i18n } = useTranslation(['accounts', 'sidebar'])
  const navigate = useNavigate()

  const { type } = Route.useParams()
  const availableTypes = useMemo(
    () => ({
      'authorization-code': {
        component: <AuthorizationCodePage />,
        title: t('accounts.options.auth', {
          ns: 'sidebar',
        }),
      },
      'exchange-code': {
        component: <ExchangeCodePage />,
        title: t('accounts.options.exchange', {
          ns: 'sidebar',
        }),
      },
      'device-auth': {
        component: <DeviceAuthPage />,
        title: t('accounts.options.device', {
          ns: 'sidebar',
        }),
      },
    }),
    [i18n.language],
  )

  const currentKey = (
    type in availableTypes ? type : 'authorization-code'
  ) as keyof typeof availableTypes
  const currentType = availableTypes[currentKey]

  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <HomeBreadcrumb />
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              {t('accounts.title', {
                ns: 'sidebar',
              })}
            </BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              {t('accounts.options.add', {
                ns: 'sidebar',
                defaultValue: 'Add Account',
              })}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Tabs
        value={currentKey}
        onValueChange={(nextType) =>
          navigate({
            to: '/accounts/add/$type',
            params: { type: nextType },
          })
        }
        className="flex flex-col flex-grow gap-4 w-full"
      >
        <div className="flex justify-center w-full">
          <TabsList className="grid grid-cols-3 max-w-lg w-full">
            <TabsTrigger value="authorization-code">
              {availableTypes['authorization-code'].title}
            </TabsTrigger>
            <TabsTrigger value="exchange-code">
              {availableTypes['exchange-code'].title}
            </TabsTrigger>
            <TabsTrigger value="device-auth">
              {availableTypes['device-auth'].title}
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex flex-grow">
          <div className="flex flex-col items-center w-full">
            {currentType.component}
          </div>
        </div>
      </Tabs>
    </>
  )
}
