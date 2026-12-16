import type { FriendsSummary } from '../../../../types/services/friends'

import {
  CustomSearch,
  CustomTable,
  CustomTablePagination,
  useTableConfig,
} from '../../../../components/ui/extended/form/table'

import { useState } from 'react'

import { Card, CardContent, CardHeader } from '../../../../components/ui/card'

import { useBlocklistColumns } from '../-columns'

import { BulkActionButton, PlayerPanel } from './-player-panel'

export function BlocklistSection({
  data,
}: {
  data: FriendsSummary['blocklist']
}) {
  const { columns } = useBlocklistColumns()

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
          No blocked players.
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
              placeholder="Search blocklist..."
            />
            <BulkActionButton
              action="unblock-all"
              count={data.length}
              label="Unblock all"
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
