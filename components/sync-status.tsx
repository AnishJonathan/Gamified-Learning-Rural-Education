"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RefreshCw, Wifi, WifiOff, CheckCircle, AlertCircle, Clock } from "lucide-react"
import { syncManager } from "@/lib/sync-manager"
import { offlineStorage } from "@/lib/offline-storage"
import { useTranslation } from "@/hooks/use-translation"

interface SyncStatusProps {
  className?: string
}

export function SyncStatus({ className }: SyncStatusProps) {
  const { t } = useTranslation()

  const [isOnline, setIsOnline] = useState(true)
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "completed" | "error">("idle")
  const [lastSyncTime, setLastSyncTime] = useState<number>(0)
  const [storageStats, setStorageStats] = useState({
    progressCount: 0,
    sessionsCount: 0,
    lessonsCount: 0,
    unsyncedProgress: 0,
    unsyncedSessions: 0,
  })

  useEffect(() => {
    setIsOnline(navigator.onLine)

    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    const handleSyncStatus = (status: string) => {
      setSyncStatus(status as any)
      if (status === "completed") {
        setLastSyncTime(Date.now())
        loadStorageStats()
      }
    }

    syncManager.addSyncListener(handleSyncStatus)

    loadStorageStats()
    setLastSyncTime(syncManager.getLastSyncTime())

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      syncManager.removeSyncListener(handleSyncStatus)
    }
  }, [])

  const loadStorageStats = async () => {
    try {
      const stats = await offlineStorage.getStorageStats()
      setStorageStats(stats)
    } catch (error) {
      console.error("Failed to load storage stats:", error)
    }
  }

  const handleManualSync = async () => {
    if (!isOnline) return

    try {
      setSyncStatus("syncing")
      const result = await syncManager.forcSync()
      if (result.success) {
        setSyncStatus("completed")
        setLastSyncTime(Date.now())
        await loadStorageStats()
      } else {
        setSyncStatus("error")
        console.error("Sync failed:", result.errors)
      }
    } catch (error) {
      setSyncStatus("error")
      console.error("Manual sync failed:", error)
    }
  }

  const formatLastSync = (timestamp: number) => {
    if (timestamp === 0) return "Never"

    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const getSyncStatusIcon = () => {
    switch (syncStatus) {
      case "syncing":
        return <RefreshCw className="w-4 h-4 animate-spin" />
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case "syncing":
        return t("sync.syncing")
      case "completed":
        return "Up to date"
      case "error":
        return "Sync failed"
      default:
        return "Ready to sync"
    }
  }

  const totalUnsynced = storageStats.unsyncedProgress + storageStats.unsyncedSessions

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {getSyncStatusIcon()}
              Data Sync Status
            </CardTitle>
            <CardDescription>
              {t("sync.lastSync")}: {formatLastSync(lastSyncTime)}
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={isOnline ? "default" : "secondary"} className="gap-1">
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {isOnline ? t("sync.online") : t("sync.offline")}
            </Badge>
            <Button
              onClick={handleManualSync}
              disabled={!isOnline || syncStatus === "syncing"}
              variant="outline"
              size="sm"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${syncStatus === "syncing" ? "animate-spin" : ""}`} />
              Sync Now
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <span className="text-sm font-medium">{getSyncStatusText()}</span>
        </div>

        {totalUnsynced > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Pending Sync</span>
              <span className="text-sm font-medium text-yellow-600">{totalUnsynced} items</span>
            </div>
            <div className="space-y-1 text-xs text-muted-foreground">
              {storageStats.unsyncedProgress > 0 && <div>• {storageStats.unsyncedProgress} progress records</div>}
              {storageStats.unsyncedSessions > 0 && <div>• {storageStats.unsyncedSessions} game sessions</div>}
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-4 text-center text-xs">
          <div>
            <div className="font-semibold">{storageStats.progressCount}</div>
            <div className="text-muted-foreground">Progress</div>
          </div>
          <div>
            <div className="font-semibold">{storageStats.sessionsCount}</div>
            <div className="text-muted-foreground">Sessions</div>
          </div>
          <div>
            <div className="font-semibold">{storageStats.lessonsCount}</div>
            <div className="text-muted-foreground">Cached</div>
          </div>
        </div>

        {syncStatus === "syncing" && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Synchronizing</span>
              <span className="text-sm">In progress...</span>
            </div>
            <Progress value={undefined} className="h-2" />
          </div>
        )}

        {syncStatus === "error" && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">Sync failed. Check your internet connection and try again.</p>
          </div>
        )}

        {syncStatus === "completed" && totalUnsynced === 0 && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">All data is synchronized and up to date.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
