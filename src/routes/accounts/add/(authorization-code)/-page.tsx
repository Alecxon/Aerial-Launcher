import { ExternalLinkIcon, UpdateIcon } from '@radix-ui/react-icons'
import { Trans, useTranslation } from 'react-i18next'

import { exampleCode } from '../../../../config/constants/examples'
import {
  epicGamesAuthorizationCodeURL,
  epicGamesLoginURL,
} from '../../../../config/fortnite/links'

import { InputSecret } from '../../../../components/ui/extended/form/input-secret'
import { Button } from '../../../../components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '../../../../components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../../../components/ui/form'

import { useHandlers } from '../-hooks'
import { useSetupForm } from './-hooks'

import { whatIsThis } from '../../../../lib/callbacks'
import { toast } from '../../../../lib/notifications'

export function AuthorizationCodePage() {
  const { t } = useTranslation(['accounts', 'general'])

  const { goToAuthorizationCodeURL } = useHandlers()
  const { form, isSubmitting, onSubmit } = useSetupForm()

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-lg w-full"
      >
        <Card className="w-full">
          <CardHeader className="border-b">
            <ol className="list-decimal list-inside space-y-1.5 text-muted-foreground text-xs">
              <li>
                Sign in to your Epic Games account at{' '}
                <span className="font-medium text-foreground select-all">
                  {epicGamesLoginURL}
                </span>
                .
              </li>
              <li>
                Click{' '}
                <span className="font-medium text-foreground">Get Code</span>{' '}
                below to open a browser tab with a JSON response.
              </li>
              <li>
                Copy the{' '}
                <code className="bg-muted px-1 py-0.5 rounded">
                  authorizationCode
                </code>{' '}
                value, paste it below, and click{' '}
                <span className="font-medium text-foreground">Login</span>.
              </li>
            </ol>
            <pre className="bg-muted/30 border font-mono mt-1.5 overflow-x-auto px-2.5 py-1.5 rounded-md text-muted-foreground text-[11px] leading-snug">
              {'{\n'}
              {'  "redirectUrl": ".../?code='}
              <span className="font-semibold text-primary">COPY_THIS</span>
              {'",\n'}
              {'  "authorizationCode": "'}
              <span className="font-semibold text-primary">COPY_THIS</span>
              {'",\n'}
              {'  ...\n'}
              {'}'}
            </pre>
          </CardHeader>
          <CardContent className="grid gap-4 pt-6">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem className="grid gap-2 space-y-0">
                  <FormLabel>
                    {t('form.credentials.login.label', {
                      ns: 'general',
                    })}
                  </FormLabel>
                  <FormControl>
                    <InputSecret
                      inputProps={{
                        placeholder: t(
                          'form.credentials.login.input.placeholder',
                          {
                            ns: 'general',
                            code: exampleCode,
                          }
                        ),
                        ...field,
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
              disabled={isSubmitting}
            />
          </CardContent>
          <CardFooter className="gap-2.5">
            <Button
              variant="secondary"
              className="space-x-1 w-full"
              asChild
            >
              <a
                href={epicGamesAuthorizationCodeURL}
                title="Click to open, right-click to copy link"
                onClick={goToAuthorizationCodeURL}
                onContextMenu={(event) => {
                  event.preventDefault()
                  window.navigator.clipboard
                    .writeText(epicGamesAuthorizationCodeURL)
                    .then(() => toast('Link copied to the clipboard'))
                    .catch(() => {})
                }}
                onAuxClick={whatIsThis()}
              >
                <Trans
                  ns="general"
                  i18nKey="form.credentials.login.get-code"
                >
                  <span>Get Code</span>
                  <ExternalLinkIcon />
                </Trans>
              </a>
            </Button>
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <UpdateIcon className="animate-spin" />
              ) : (
                t('actions.login', {
                  ns: 'general',
                })
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  )
}
