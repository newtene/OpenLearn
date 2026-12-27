import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { ContentProvider, useCatalog } from '@/features/content/contentContext.jsx'
import { StudyProvider, useStudy } from '@/features/store/studyContext.jsx'
import { getDue } from '@/features/store/selectors.js'
import { FEATURE_FLAGS } from '@/features/shared/flags.js'
import { MomentumProvider, useMomentum } from '@/features/momentum/momentumContext.jsx'
import { FlashcardsProvider } from '@/features/flashcards/flashcardsContext.jsx'
import { computeAllChapterMastery } from '@/features/momentum/chapterMastery.js'
import RewardToast from '@/features/momentum/RewardToast.jsx'
import ConfettiCanvas from '@/features/momentum/ConfettiCanvas.jsx'
import Header from '@/components/Header.jsx'
import MobileNav from '@/components/MobileNav.jsx'
import ErrorBoundary from '@/components/ErrorBoundary.jsx'
import HomePage from '@/features/home/HomePage.jsx'
import WeekSummary from '@/features/progress/WeekSummary.jsx'
import Mascot from '@/features/rewards/Mascot.jsx'
import MilestoneNotice from '@/features/rewards/MilestoneNotice.jsx'
import SearchDialog from '@/features/search/SearchDialog.jsx'

// Lazy-loaded heavy routes and optional narration module so Home stays fast.
const CatalogPage = lazy(() => import('@/pages/CatalogPage.jsx'))
const LessonPage = lazy(() => import('@/pages/LessonPage.jsx'))
const SavedPage = lazy(() => import('@/features/reader/SavedPage.jsx'))
const ReviewPage = lazy(() => import('@/features/review/ReviewPage.jsx'))
const ProgressPage = lazy(() => import('@/features/progress/ProgressPage.jsx'))
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage.jsx'))
const RewardsPage = lazy(() => import('@/features/momentum/RewardsPage.jsx'))
const SpeechPlayer = lazy(() => import('@/features/speech/SpeechPlayer.jsx'))
const FlashcardsHubPage = lazy(() => import('@/features/flashcards/FlashcardsHubPage.jsx'))
const FlashcardsPage = lazy(() => import('@/features/flashcards/FlashcardsPage.jsx'))
const DavePage = lazy(() => import('@/pages/DavePage.jsx'))
const DaveAssistant = lazy(() => import('@/components/DaveAssistant.jsx'))

function RouteFallback() {
  return (
    <main className="max-w-[1160px] mx-auto px-4 sm:px-6 py-10">
      <div className="h-8 w-40 rounded bg-panel animate-pulse mb-4" role="status" aria-label="Loading page" />
      <div className="h-44 rounded-2xl bg-panel animate-pulse" />
    </main>
  )
}

function isEditableElement(target) {
  if (!target || typeof target !== 'object') return false
  const tag = String(target.tagName || '').toUpperCase()
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (target.isContentEditable) return true
  return false
}

const ROUTE_TITLES = {
  '/': 'OpenLearn — Study Notes & Practice',
  '/library': 'Library — OpenLearn',
  '/flashcards': 'Flashcards — OpenLearn',
  '/review': 'Review — OpenLearn',
  '/progress': 'Progress — OpenLearn',
  '/saved': 'Saved — OpenLearn',
  '/settings': 'Settings — OpenLearn',
  '/rewards': 'Rewards — OpenLearn',
  '/dave': 'Ask Dave — OpenLearn',
}

function LazySpeechPlayerSlot(props) {
  return (
    <Suspense fallback={null}>
      <SpeechPlayer {...props} />
    </Suspense>
  )
}

function AppShell() {
  const location = useLocation()
  const { catalog } = useCatalog()
  const {
    snapshot,
    storageStatus,
    resolvedTheme,
    dispatch,
    milestoneNotice,
    dismissMilestoneNotice,
  } = useStudy()
  const momentum = useMomentum()
  const [searchOpen, setSearchOpen] = useState(false)
  const masterySeededRef = useRef(false)

  const isLessonRoute = location.pathname.startsWith('/learn/')
  const isFlashcardStudioRoute = location.pathname.startsWith('/flashcards/')
  const isDaveRoute = location.pathname === '/dave' || location.pathname.startsWith('/dave/')

  const dueCount = useMemo(
    () => (FEATURE_FLAGS.review ? getDue(snapshot, catalog).dueCount : 0),
    [snapshot, catalog]
  )

  // Automatically sync chapter mastery trophies derived from real progress.
  // First boot is silent so returning users aren't flooded with popups.
  useEffect(() => {
    if (!FEATURE_FLAGS.momentum || !momentum.state.enabled || !catalog?.chapters?.length) return
    const all = computeAllChapterMastery(snapshot, catalog)
    const isInitial = !masterySeededRef.current
    masterySeededRef.current = true
    for (const ch of all.list) {
      if (!ch.isMastered) continue
      if (momentum.state.masteredChapters && Object.prototype.hasOwnProperty.call(momentum.state.masteredChapters, ch.key)) {
        continue
      }
      momentum.dispatch(
        {
          type: 'SYNC_CHAPTER_MASTERY',
          chapterKey: ch.key,
          chapterName: ch.chapter,
          subject: ch.subject,
          isMastered: true,
          silent: isInitial,
        },
        { silent: isInitial }
      )
    }
  }, [snapshot, catalog, momentum.state.enabled]) // eslint-disable-line react-hooks/exhaustive-deps

  // Global search shortcuts: / and Ctrl/Cmd+K (ignoring editable inputs and IME composition)
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.isComposing || event.keyCode === 229) return
      const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      const isSlash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey
      if (isCmdK || (isSlash && !isEditableElement(event.target))) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Per-route document titles & main heading focus on route change (except hash jumps)
  useEffect(() => {
    if (!isLessonRoute && !isFlashcardStudioRoute) {
      document.title = isDaveRoute
        ? 'Ask Dave — OpenLearn'
        : ROUTE_TITLES[location.pathname] || 'OpenLearn'
    }
    if (!location.hash) {
      const mainH1 = document.querySelector('main h1')
      if (mainH1 && typeof mainH1.focus === 'function' && mainH1.getAttribute('tabindex') === '-1') {
        mainH1.focus({ preventScroll: true })
      }
    }
  }, [location.pathname, location.hash, isLessonRoute, isFlashcardStudioRoute, isDaveRoute])

  const handleThemeChange = (nextTheme) => {
    dispatch({ type: 'SET_PREFERENCE', key: 'theme', value: nextTheme })
  }

  return (
    <div id="top" className="min-h-screen bg-[var(--canvas)] text-[var(--text)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header
        onSearch={() => setSearchOpen(true)}
        onThemeChange={handleThemeChange}
        resolvedTheme={resolvedTheme}
        showFlashcards={FEATURE_FLAGS.flashcards}
        showReview={FEATURE_FLAGS.review}
        showRewards={FEATURE_FLAGS.momentum}
        dueCount={dueCount}
        rewardCoins={momentum.state.enabled ? momentum.state.coins : 0}
        rewardFreeRolls={momentum.state.enabled ? momentum.state.freeRolls : 0}
        showDave={FEATURE_FLAGS.dave}
        onAskDave={() => window.dispatchEvent(new CustomEvent('openDaveAssistant'))}
      />

      {storageStatus !== 'ok' && location.pathname !== '/settings' && (
        <div
          role="alert"
          className="bg-[var(--warning-soft)] border-b border-[var(--line)] no-print"
        >
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-strong)]">
            <span className="inline-flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-[var(--warning)] shrink-0" aria-hidden="true" />
              {storageStatus === 'memory'
                ? 'Changes are only in this tab because browser storage is unavailable.'
                : 'Stored data needs attention. Your existing data has not been overwritten.'}
            </span>
            <Link to="/settings" className="font-medium text-[var(--accent)] underline underline-offset-2">
              Open Settings
            </Link>
          </div>
        </div>
      )}

      {FEATURE_FLAGS.rewards && (
        <MilestoneNotice
          items={milestoneNotice}
          onDismiss={dismissMilestoneNotice}
          Mascot={Mascot}
          showMascot={snapshot?.preferences?.showMascot !== false}
        />
      )}

      <div id="main-content">
        <ErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onSearch={() => setSearchOpen(true)}
                    WeekSummary={FEATURE_FLAGS.weeklyGoals ? WeekSummary : null}
                    Mascot={Mascot}
                  />
                }
              />
              <Route path="/library" element={<CatalogPage />} />
              {FEATURE_FLAGS.flashcards && (
                <>
                  <Route path="/flashcards" element={<FlashcardsHubPage />} />
                  <Route path="/flashcards/chapter/:chapterKey" element={<FlashcardsPage key={location.pathname} />} />
                  <Route path="/flashcards/:lessonId" element={<FlashcardsPage key={location.pathname} />} />
                </>
              )}
              <Route path="/learn" element={<Navigate to="/" replace />} />
              <Route
                path="/learn/:lessonId"
                element={
                  <LessonPage
                    key={location.pathname}
                    Player={FEATURE_FLAGS.speech ? LazySpeechPlayerSlot : null}
                  />
                }
              />
              <Route path="/saved" element={<SavedPage />} />
              {FEATURE_FLAGS.review && (
                <Route path="/review" element={<ReviewPage Mascot={Mascot} />} />
              )}
              <Route path="/progress" element={<ProgressPage Mascot={Mascot} />} />
              {FEATURE_FLAGS.momentum && (
                <Route path="/rewards" element={<RewardsPage />} />
              )}
              <Route path="/arcade" element={<Navigate to="/rewards" replace />} />
              <Route path="/settings" element={<SettingsPage />} />
              {FEATURE_FLAGS.dave && (
                <>
                  <Route path="/dave" element={<DavePage />} />
                  <Route path="/dave/:chatKey" element={<DavePage />} />
                </>
              )}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>

      {!isLessonRoute && !isDaveRoute && (
        <MobileNav
          showFlashcards={FEATURE_FLAGS.flashcards}
          showReview={FEATURE_FLAGS.review}
          showRewards={FEATURE_FLAGS.momentum}
          dueCount={dueCount}
          rewardCoins={momentum.state.enabled ? momentum.state.coins : 0}
        />
      )}

      {FEATURE_FLAGS.momentum && (
        <>
          <ConfettiCanvas burst={momentum.confettiBurst} reducedMotion={momentum.reducedMotion} />
          <RewardToast />
        </>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      {FEATURE_FLAGS.dave && (
        <Suspense fallback={null}>
          <DaveAssistant />
        </Suspense>
      )}
    </div>
  )
}

export default function App() {
  return (
    <ContentProvider>
      <StudyProvider>
        <MomentumProvider>
          <FlashcardsProvider>
            <AppShell />
          </FlashcardsProvider>
        </MomentumProvider>
      </StudyProvider>
    </ContentProvider>
  )
}
