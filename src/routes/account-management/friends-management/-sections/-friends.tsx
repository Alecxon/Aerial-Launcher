import type { FriendsSummary } from '../../../../types/services/friends'

import {
  CustomSearch,
  CustomTable,
  CustomTablePagination,
  useTableConfig,
} from '../../../../components/ui/extended/form/table'

import { useState } from 'react'

import { Card, CardContent, CardHeader } from '../../../../components/ui/card'

import { useFriendsColumns } from '../-columns'

import { BulkActionButton, PlayerPanel } from './-player-panel'

export function FriendsSection({
  data,
}: {
  data: FriendsSummary['friends']
}) {
  const { columns } = useFriendsColumns()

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
          No friends to show.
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
          <div className="flex gap-2 items-center w-full">
            <CustomSearch
              table={table}
              placeholder="Search friends..."
            />
            <BulkActionButton
              action="remove-friends"
              count={data.length}
              label="Remove all"
            />
          </div>
          <p className="text-muted-foreground text-xs">
            Click a player to view details and actions.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <CustomTable
            table={table}
            activeRowId={openId}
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
