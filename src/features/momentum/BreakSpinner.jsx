import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Plus, RotateCw, Trash2 } from 'lucide-react'
import { useMomentum } from '@/features/momentum/momentumContext.jsx'
import { RARITY_CONFIG, getRollCost } from '@/features/momentum/schema.js'
import { playReward, playSpinTick } from '@/features/momentum/sfx.js'

const TILE_WIDTH = 168
const TILE_GAP = 10
const STRIDE = TILE_WIDTH + TILE_GAP
const TAPE_LENGTH = 52
const WINNER_INDEX = 40
const SPIN_DURATION_MS = 3800

function pickDecorativeTile(rewards, seed) {
  const pool = rewards.length > 0 ? rewards : [{ id: 'fallback', label: 'Break', rarity: 'common' }]
  const r = ((Math.sin(seed * 9301 + 49297) * 233280) % 1 + 1) % 1
  let rarity = 'common'
  if (r > 0.9) rarity = 'legendary'
  else if (r > 0.65) rarity = 'rare'
  const bucket = pool.filter((item) => item.rarity === rarity)
  const list = bucket.length > 0 ? bucket : pool
  return list[Math.floor((r * 997) % list.length)]
}

export default function BreakSpinner() {
  const { state, dispatch, reducedMotion, triggerConfetti, showToast } = useMomentum()
  const viewportRef = useRef(null)
  const rafRef = useRef(0)

  const [spinning, setSpinning] = useState(false)
  const [tape, setTape] = useState(() =>
    Array.from({ length: 12 }, (_, i) => pickDecorativeTile(state.rewards, i + 1))
  )
  const [offsetX, setOffsetX] = useState(0)
  const [lastWon, setLastWon] = useState(null)
  const [showEditor, setShowEditor] = useState(false)
  const [newLabel, setNewLabel] = useState('')
  const [newRarity, setNewRarity] = useState('common')

  const rollCost = getRollCost(state)
  const canRoll = !spinning && (state.freeRolls > 0 || state.coins >= rollCost)

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
  }, [])

  const oddsText = useMemo(() => {
    const legLeft = Math.max(0, 12 - (state.spinsSinceLegendary || 0))
    if (legLeft <= 3) return `Legendary guaranteed in ${legLeft}`
    const rareLeft = Math.max(0, 5 - (state.spinsSinceRare || 0))
    if (rareLeft <= 2) return `Rare or higher in ${rareLeft}`
    return `${RARITY_CONFIG.common.weight}% common · ${RARITY_CONFIG.rare.weight}% rare · ${RARITY_CONFIG.legendary.weight}% legendary`
  }, [state.spinsSinceLegendary, state.spinsSinceRare])

  const handleRoll = () => {
    if (!canRoll) return
    const result = dispatch({ type: 'ROLL_REWARD' }, { silent: true })
    const rewardEvent = result.events.find((e) => e.type === 'REWARD_WON')
    if (!rewardEvent) return

    const winner = rewardEvent.entry
    const nextTape = Array.from({ length: TAPE_LENGTH }, (_, i) =>
      i === WINNER_INDEX
        ? { id: winner.rewardId, label: winner.label, rarity: winner.rarity }
        : pickDecorativeTile(state.rewards, Date.now() * 0.001 + i * 3.17)
    )

    setLastWon(null)
    setTape(nextTape)

    if (reducedMotion) {
      const vpWidth = viewportRef.current?.clientWidth || 640
      setOffsetX(WINNER_INDEX * STRIDE + TILE_WIDTH / 2 - vpWidth / 2)
      setLastWon(winner)
      if (state.soundEnabled) playReward(winner.rarity)
      showToast({
        tone: winner.rarity === 'legendary' ? 'legendary' : winner.rarity === 'rare' ? 'accent' : 'default',
        title: winner.label,
        detail: RARITY_CONFIG[winner.rarity].label,
      }, 3200)
      return
    }

    setSpinning(true)
    const vpWidth = viewportRef.current?.clientWidth || 640
    const jitter = (Math.random() - 0.5) * (TILE_WIDTH * 0.5)
    const targetOffset = WINNER_INDEX * STRIDE + TILE_WIDTH / 2 + jitter - vpWidth / 2

    const startTime = performance.now()
    let lastTickIndex = -1

    const animate = (now) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / SPIN_DURATION_MS)
      const eased = 1 - Math.pow(1 - t, 4)
      const current = eased * targetOffset
      setOffsetX(current)

      const centerIndex = Math.floor((current + vpWidth / 2) / STRIDE)
      if (centerIndex !== lastTickIndex && centerIndex >= 0) {
        lastTickIndex = centerIndex
        if (state.soundEnabled) playSpinTick(t)
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        rafRef.current = 0
        setSpinning(false)
        setLastWon(winner)
        if (state.soundEnabled) playReward(winner.rarity)
        if (winner.rarity === 'legendary') triggerConfetti('big')
        else if (winner.rarity === 'rare') triggerConfetti('medium')
        else triggerConfetti('small')
        showToast({
          tone: winner.rarity === 'legendary' ? 'legendary' : winner.rarity === 'rare' ? 'accent' : 'default',
          title: winner.label,
          detail: RARITY_CONFIG[winner.rarity].label,
        }, 3600)
      }
    }

    setOffsetX(0)
    rafRef.current = requestAnimationFrame(animate)
  }

  const handleAddReward = (event) => {
    event.preventDefault()
    if (!newLabel.trim()) return
    dispatch({ type: 'ADD_REWARD', label: newLabel, rarity: newRarity })
    setNewLabel('')
  }

  const unclaimedCount = state.inventory.filter((i) => !i.claimed).length

  return (
    <section aria-labelledby="break-roll-heading" className="bg-panel border-none rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 id="break-roll-heading" className="text-base font-semibold text-[var(--text-strong)]">
            Break roll
          </h2>
          <p className="text-xs text-[var(--muted)] mt-0.5 tabular-nums">
            {oddsText}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEditor((v) => !v)}
            className="px-3.5 min-h-[40px] rounded-full border border-line hover:border-[var(--line-strong)] hover:bg-hover text-xs font-medium text-[var(--text)] transition-colors"
          >
            {showEditor ? 'Done' : 'Edit pool'}
          </button>
          <button
            type="button"
            disabled={!canRoll}
            onClick={handleRoll}
            className="inline-flex items-center gap-2 px-5 min-h-[40px] rounded-full bg-[var(--text-strong)] text-[var(--canvas)] text-xs font-semibold border-0 hover:opacity-90 disabled:opacity-35 transition-opacity cursor-pointer disabled:cursor-not-allowed"
          >
            <RotateCw className={`w-3.5 h-3.5 ${spinning ? 'animate-spin' : ''}`} aria-hidden="true" />
            {spinning
              ? 'Rolling'
              : state.freeRolls > 0
                ? `Free roll (${state.freeRolls})`
                : `Roll (${rollCost} ${rollCost === 1 ? 'coin' : 'coins'})`}
          </button>
        </div>
      </div>

      {/* Horizontal loot tape */}
      <div
        ref={viewportRef}
        className="relative overflow-hidden rounded-xl bg-inset h-[96px] flex items-center select-none"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[var(--text-strong)] z-10 pointer-events-none"
        />
        <div
          className="flex items-center will-change-transform"
          style={{
            gap: `${TILE_GAP}px`,
            transform: `translate3d(${-offsetX}px, 0, 0)`,
          }}
        >
          {tape.map((item, idx) => {
            const cfg = RARITY_CONFIG[item.rarity] || RARITY_CONFIG.common
            const isWinTile = !spinning && lastWon && idx === WINNER_INDEX
            return (
              <div
                key={`${item.id}-${idx}`}
                style={{ width: `${TILE_WIDTH}px` }}
                className={`shrink-0 h-[72px] rounded-xl px-3 flex flex-col justify-center gap-1.5 transition-colors ${
                  isWinTile ? 'bg-hover ring-1 ring-[var(--text-strong)]' : 'bg-panel'
                }`}
              >
                <span className={`self-start px-2 py-0.5 rounded-full text-[10px] font-semibold border-0 ${cfg.pillClass}`}>
                  {cfg.label}
                </span>
                <span className="text-xs font-medium text-[var(--text-strong)] truncate">
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {lastWon && (
        <div className="mastery-toast-in flex flex-wrap items-center justify-between gap-3 py-3 px-4 rounded-xl bg-inset">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border-0 ${(RARITY_CONFIG[lastWon.rarity] || RARITY_CONFIG.common).pillClass}`}>
              {(RARITY_CONFIG[lastWon.rarity] || RARITY_CONFIG.common).label}
            </span>
            <span className="text-sm font-semibold text-[var(--text-strong)] truncate">
              {lastWon.label}
            </span>
          </div>
          <span className="text-xs text-[var(--muted)]">
            Added below
          </span>
        </div>
      )}

      {/* Editable reward pool */}
      {showEditor && (
        <div className="pt-1 space-y-3 border-b border-line pb-4">
          <form onSubmit={handleAddReward} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="New reward"
              maxLength={80}
              className="flex-1 min-w-[180px] bg-transparent border border-line focus:border-[var(--line-strong)] rounded-xl px-3 py-2 text-sm text-[var(--text-strong)] outline-none"
            />
            <select
              value={newRarity}
              onChange={(e) => setNewRarity(e.target.value)}
              aria-label="Reward rarity"
              className="bg-inset border border-line focus:border-[var(--line-strong)] rounded-xl px-3 py-2 text-sm text-[var(--text-strong)] outline-none"
            >
              <option value="common">Common (65%)</option>
              <option value="rare">Rare (25%)</option>
              <option value="legendary">Legendary (10%)</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--text-strong)] text-[var(--canvas)] text-xs font-semibold border-0 hover:opacity-90"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add
            </button>
          </form>

          <ul className="divide-y divide-line">
            {state.rewards.map((reward) => {
              const cfg = RARITY_CONFIG[reward.rarity] || RARITY_CONFIG.common
              return (
                <li key={reward.id} className="group py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border-0 shrink-0 ${cfg.pillClass}`}>
                      {cfg.label}
                    </span>
                    <span className="text-sm text-[var(--text)] truncate">{reward.label}</span>
                  </div>
                  <button
                    type="button"
                    disabled={state.rewards.length <= 1}
                    onClick={() => dispatch({ type: 'DELETE_REWARD', rewardId: reward.id })}
                    aria-label={`Remove ${reward.label}`}
                    className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--error)] disabled:opacity-25 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* Reward inventory log */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-[var(--text-secondary)]">
            Your breaks
          </h3>
          <span className="text-xs text-[var(--muted)] tabular-nums">
            {unclaimedCount} unused · {state.lifetimeRolls} rolled
          </span>
        </div>

        {state.inventory.length === 0 ? (
          <p className="text-xs text-[var(--muted)] py-2">
            No rolls yet. Earn {rollCost} {rollCost === 1 ? 'coin' : 'coins'} from lessons, quizzes, or reviews.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {state.inventory.slice(0, 12).map((item) => {
              const cfg = RARITY_CONFIG[item.rarity] || RARITY_CONFIG.common
              return (
                <li
                  key={item.id}
                  className="group py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border-0 shrink-0 ${cfg.pillClass}`}>
                      {cfg.label}
                    </span>
                    <span className={`text-sm truncate ${item.claimed ? 'line-through text-[var(--muted)]' : 'text-[var(--text-strong)]'}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'TOGGLE_CLAIM_REWARD', inventoryId: item.id })}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        item.claimed
                          ? 'text-[var(--muted)] hover:text-[var(--text-strong)]'
                          : 'bg-inset hover:bg-hover text-[var(--text-strong)]'
                      }`}
                    >
                      {item.claimed && <Check className="w-3 h-3 text-[var(--success)]" aria-hidden="true" />}
                      {item.claimed ? 'Used' : 'Use'}
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'DELETE_INVENTORY_ITEM', inventoryId: item.id })}
                      aria-label={`Delete ${item.label}`}
                      className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--error)] opacity-60 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
