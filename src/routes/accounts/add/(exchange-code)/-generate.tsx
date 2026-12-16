import { Clipboard } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { InputSecret } from '../../../../components/ui/extended/form/input-secret'
import { Button } from '../../../../components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from '../../../../components/ui/card'

import { useGenerateHandlers } from './-hooks'

import { parseCustomDisplayName } from '../../../../lib/utils'

export function GenerateExchangeCodePage() {
  const { t } = useTranslation(['accounts'], {
    keyPrefix: 'exchange-code.form.generate-code',
  })

  const {
    generatedCode,
    selected,
    handleCopyCode,
    handleGenerateExchange,
  } = useGenerateHandlers()

  return (
    <>
      <Card className="w-full">
        <CardContent className="grid gap-4 pt-6">
          <CardDescription>
            Generate an exchange code for{' '}
            <span className="font-bold">
              {parseCustomDisplayName(selected)}
            </span>
          </CardDescription>
          <InputSecret
            buttonProps={{
              disabled: generatedCode === null,
              onClick: handleCopyCode,
            }}
            inputProps={{
              placeholder: t('input.placeholder'),
              value: generatedCode ?? '',
              disabled: true,
            }}
            iconButton={<Clipboard size={16} />}
          />
        </CardContent>
        <CardFooter className="space-x-6">
          <Button
            className="w-full"
            onClick={handleGenerateExchange}
          >
            {t('submit-button')}
          </Button>
        </CardFooter>
      </Card>
    </>
  )
}
