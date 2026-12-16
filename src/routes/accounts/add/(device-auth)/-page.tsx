import { UpdateIcon } from '@radix-ui/react-icons'
import { Info } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { InputSecret } from '../../../../components/ui/extended/form/input-secret'
import { Button } from '../../../../components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
} from '../../../../components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../../../components/ui/form'

import { useSetupForm } from './-hooks'

export function DeviceAuthPage() {
  const { t } = useTranslation(['general'])

  const { form, isSubmitting, onSubmit } = useSetupForm()

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="max-w-lg w-full"
      >
        <Card className="w-full">
          <CardContent className="grid gap-4 pt-6">
            <FormField
              control={form.control}
              name="accountId"
              render={({ field }) => (
                <FormItem className="grid gap-2 space-y-0">
                  <FormLabel>{t('form.credentials.account-id')}</FormLabel>
                  <FormControl>
                    <InputSecret inputProps={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
              disabled={isSubmitting}
            />
            <FormField
              control={form.control}
              name="deviceId"
              render={({ field }) => (
                <FormItem className="grid gap-2 space-y-0">
                  <FormLabel>{t('form.credentials.device-id')}</FormLabel>
                  <FormControl>
                    <InputSecret inputProps={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
              disabled={isSubmitting}
            />
            <FormField
              control={form.control}
              name="secret"
              render={({ field }) => (
                <FormItem className="grid gap-2 space-y-0">
                  <FormLabel>{t('form.credentials.secret')}</FormLabel>
                  <FormControl>
                    <InputSecret inputProps={field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
              disabled={isSubmitting}
            />
          </CardContent>
          <CardFooter className="flex-col gap-3">
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <UpdateIcon className="animate-spin" />
              ) : (
                t('actions.login')
              )}
            </Button>
            <p className="flex gap-1.5 items-start text-muted-foreground text-xs w-full">
              <Info className="mt-0.5 shrink-0 size-3.5" />
              <span>Must be created with the Fortnite Android client.</span>
            </p>
          </CardFooter>
        </Card>
      </form>
    </Form>
  )
}
