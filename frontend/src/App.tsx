import { useCallback, useEffect, useState } from 'react'
import { AppShell } from './components/AppShell'
import { ToastProvider, useToast } from './components/Toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { WardrobeProvider, useWardrobe } from './context/WardrobeContext'
import { lookFingerprint } from './lib/format'
import { loadSavedLooks, saveSavedLooks, type SavedLook } from './lib/storage'
import { AddGarmentScreen } from './screens/AddGarmentScreen'
import { AuthScreen } from './screens/AuthScreen'
import { LooksScreen } from './screens/LooksScreen'
import { StylistScreen } from './screens/StylistScreen'
import { WardrobeScreen } from './screens/WardrobeScreen'
import type { GenerateRequest, OutfitSuggestion, Screen } from './types/api'

function fingerprint(outfit: OutfitSuggestion): string {
  return lookFingerprint(
    outfit.outfit_items,
    outfit.explanation.slice(0, 32),
    outfit.tip.slice(0, 32),
  )
}

function StyloApp() {
  const { isAuthenticated } = useAuth()
  const { generateLooks } = useWardrobe()
  const { notify } = useToast()
  const [screen, setScreen] = useState<Screen>('wardrobe')
  const [looks, setLooks] = useState<OutfitSuggestion[]>([])
  const [generating, setGenerating] = useState(false)
  const [generateError, setGenerateError] = useState<string | null>(null)
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() => loadSavedLooks())

  useEffect(() => {
    saveSavedLooks(savedLooks)
  }, [savedLooks])

  useEffect(() => {
    if (!isAuthenticated) {
      setScreen('wardrobe')
      setLooks([])
      setGenerateError(null)
    }
  }, [isAuthenticated])

  const isSaved = useCallback(
    (outfit: OutfitSuggestion) => {
      const fp = fingerprint(outfit)
      return savedLooks.some((saved) => saved.id === fp)
    },
    [savedLooks],
  )

  const toggleSave = useCallback(
    (outfit: OutfitSuggestion) => {
      const id = fingerprint(outfit)
      setSavedLooks((prev) => {
        if (prev.some((s) => s.id === id)) {
          notify('Removed from your lookbook', 'info')
          return prev.filter((s) => s.id !== id)
        }
        notify('Saved to your lookbook', 'success')
        return [{ id, outfit, savedAt: new Date().toISOString() }, ...prev]
      })
    },
    [notify],
  )

  const runGenerate = useCallback(
    async (req: GenerateRequest, replaceIndex?: number) => {
      setGenerating(true)
      setGenerateError(null)
      try {
        const result = await generateLooks(req)
        if (replaceIndex !== undefined) {
          setLooks((prev) => {
            const next = [...prev]
            if (result[0]) next[replaceIndex] = result[0]
            return next
          })
          notify('A fresh look is ready', 'success')
        } else {
          setLooks(result)
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Could not compose looks right now. Please retry.'
        setGenerateError(message)
        notify(message, 'error')
      } finally {
        setGenerating(false)
      }
    },
    [generateLooks, notify],
  )

  if (!isAuthenticated) return <AuthScreen />

  return (
    <AppShell screen={screen} onNavigate={setScreen} onAdd={() => setScreen('add')}>
      {screen === 'wardrobe' && <WardrobeScreen onAdd={() => setScreen('add')} />}
      {screen === 'add' && <AddGarmentScreen onDone={() => setScreen('wardrobe')} />}
      {screen === 'stylist' && (
        <StylistScreen
          looks={looks}
          generating={generating}
          error={generateError}
          onGenerate={(req) => void runGenerate(req)}
          onRegenerateOne={(index, req) => void runGenerate(req, index)}
          onToggleSave={toggleSave}
          isSaved={isSaved}
          onGoToWardrobe={() => setScreen('wardrobe')}
        />
      )}
      {screen === 'looks' && (
        <LooksScreen
          savedLooks={savedLooks}
          onUnsave={toggleSave}
          onGoToStylist={() => setScreen('stylist')}
        />
      )}
    </AppShell>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <WardrobeProvider>
          <StyloApp />
        </WardrobeProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
