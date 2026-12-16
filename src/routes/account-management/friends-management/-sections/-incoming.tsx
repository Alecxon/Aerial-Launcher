import type { FriendsSummary } from '../../../../types/services/friends'

import {
  CustomSearch,
  CustomTable,
  CustomTablePagination,
  useTableConfig,
} from '../../../../components/ui/extended/form/table'

import { useEffect, useState } from 'react'
import { UpdateIcon } from '@radix-ui/react-icons'
import { toast } from 'sonner'

import { Button } from '../../../../components/ui/button'
import { Card, CardContent, CardHeader } from '../../../../components/ui/card'

import { useIncomingColumns } from '../-columns'

import { useFriendsManagementActions } from '../../../../hooks/management/friends'

import { PlayerPanel } from './-player-panel'

export function IncomingSection({
  data,
}: {
  data: FriendsSummary['incoming']
}) {
  const { columns } = useIncomingColumns()
  const { account, isLoading, updateLoading } =
    useFriendsManagementActions()
  const [armed, setArmed] = useState<'accept' | 'decline' | null>(null)
  const [running, setRunning] = useState<'accept' | 'decline' | null>(null)

  useEffect(() => {
    if (!armed) return
    const timeout = setTimeout(() => setArmed(null), 5_000)
    return () => clearTimeout(timeout)
  }, [armed])

  useEffect(() => {
    setArmed(null)
  }, [account?.accountId])

  const handleRespondAll = (action: 'accept' | 'decline') => async () => {
    if (!account || running) return

    if (armed !== action) {
      setArmed(action)
      return
    }

    setArmed(null)
    setRunning(action)

    try {
      const result = await window.electronAPI.respondToIncomingFriends(
        account,
        action
      )
      const verb = action === 'accept' ? 'Accepted' : 'Declined'

      if (result.total === 0 && !result.error) {
        toast.info('No incoming friend requests left.')
      } else if (result.failed === 0) {
        toast.success(`${verb} ${result.succeeded} friend request(s).`)
      } else {
        toast.warning(
          `${verb} ${result.succeeded} of ${result.total}. ${result.failed} failed${result.error ? `: ${result.error}` : ''}`
        )
      }
    } catch (error) {
      toast.error((error as Error)?.message ?? 'Something went wrong.')
    } finally {
      setRunning(null)
      updateLoading(true)
      window.electronAPI.requestFriendsSummary(account)
    }
  }

  const buttonsDisabled =
    !account || data.length <= 0 || isLoading || running !== null

  const [openId, setOpenId] = useState<string | null>(null)

  const { perPageList, table } = useTableConfig({
    columns,
    data,
    rowId: 'accountId',
  })

  if (data.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="py-8 text-center text-muted-foreground text-sm">
          No incoming requests.
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {openId && (
        <PlayerPanel
          key={openId}
          accountId={openId}
          onClose={() => setOpenId(null)}
        />
      )}

      <Card className="overflow-hidden w-full">
        <CardHeader className="border-b p-4 space-y-2">
          <div className="flex flex-wrap gap-2 items-center w-full">
            <div className="flex-1 min-w-36">
              <CustomSearch
                table={table}
                placeholder="Search incoming..."
              />
            </div>
            <Button
              size="sm"
              variant={armed === 'accept' ? 'default' : 'secondary'}
              className="gap-1.5 h-10 shrink-0"
              disabled={buttonsDisabled}
              onClick={handleRespondAll('accept')}
            >
              {running === 'accept' && (
                <UpdateIcon className="animate-spin size-4" />
              )}
              {armed === 'accept' ? `Confirm (${data.length})` : 'Accept all'}
            </Button>
            <Button
              size="sm"
              variant={armed === 'decline' ? 'destructive' : 'secondary'}
              className="gap-1.5 h-10 shrink-0"
              disabled={buttonsDisabled}
              onClick={handleRespondAll('decline')}
            >
              {running === 'decline' && (
                <UpdateIcon className="animate-spin size-4" />
              )}
              {armed === 'decline' ? `Confirm (${data.length})` : 'Decline all'}
            </Button>
          </div>
          <p className="text-muted-foreground text-xs">
            Click a player to view details and actions.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <CustomTable
            table={table}
            activeRowId={openId}
            hideHeader
            onRowClick={(row) =>
              setOpenId((prev) =>
                prev === row.accountId ? null : row.accountId,
              )
            }
          />
        </CardContent>
      </Card>

      <CustomTablePagination
        table={table}
        perPageList={perPageList}
      />
    </div>
  )
}
