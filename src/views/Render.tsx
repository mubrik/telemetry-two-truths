/**
 * Render view — Two Truths and a Lie
 * Displays 3 statements with a countdown timer, reveals false statement after countdown.
 */

import { useUiScaleToSetRem } from '@telemetryos/sdk/react'
import { useState, useEffect } from 'react'
import {
  useThemeStoreState,
  useUiScaleStoreState,
  usePagePaddingStoreState,
  useAnimationStoreState,
  useShowBackgroundStoreState,
  useQuestionSetsStoreState,
  useRevealDelayStoreState,
  useRevealHoldTimeStoreState,
  useTextColorStoreState,
  useBackgroundColorStoreState,
  useBackgroundTransparencyStoreState,
} from '../hooks/store'
import './Render.css'

export function Render() {
  // ── Store state ──────────────────────────────────────────────────────────
  const [isLoadingScale, uiScale] = useUiScaleStoreState()
  const [isLoadingPadding] = usePagePaddingStoreState()
  const [isLoadingTheme] = useThemeStoreState()
  const [isLoadingAnim] = useAnimationStoreState()
  const [isLoadingBg] = useShowBackgroundStoreState()
  const [isLoadingSets, questionSets] = useQuestionSetsStoreState()
  const [isLoadingRevealDelay, revealDelay] = useRevealDelayStoreState()
  const [isLoadingHoldTime, holdTime] = useRevealHoldTimeStoreState()
  const [isLoadingTextColor] = useTextColorStoreState()
  const [isLoadingBgColor] = useBackgroundColorStoreState()
  const [isLoadingBgTransparency] = useBackgroundTransparencyStoreState()

  useUiScaleToSetRem(uiScale)

  // ── Question cycling state ───────────────────────────────────────────────
  const [currentSetIndex, setCurrentSetIndex] = useState(0)
  const [countdownSeconds, setCountdownSeconds] = useState<number | null>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  // ── Initialize and manage countdown/reveal cycle ──────────────────────────
  useEffect(() => {
    if (questionSets.length === 0) return

    if (!isRevealed) {
      // Countdown phase
      if (countdownSeconds === null) {
        setCountdownSeconds(revealDelay)
      }

      const timer = setInterval(() => {
        setCountdownSeconds((prev) => {
          if (prev === null || prev <= 1) {
            // Countdown reached zero — reveal
            setIsRevealed(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    } else {
      // Hold phase after reveal
      const holdTimer = setTimeout(() => {
        // Advance to next set
        setCurrentSetIndex((prev) => (prev + 1) % questionSets.length)
        setIsRevealed(false)
        setCountdownSeconds(null)
      }, holdTime * 1000)

      return () => clearTimeout(holdTimer)
    }
  }, [isRevealed, countdownSeconds, revealDelay, holdTime, questionSets.length])

  // ── If no questions configured, render transparent ────────────────────────
  if (questionSets.length === 0 || isLoadingSets) {
    return <div className="render" style={{ backgroundColor: 'transparent' }} />
  }

  const currentSet = questionSets[currentSetIndex]
  const falseIndex = currentSet.falseIndex
  const showExplanation = isRevealed && currentSet.explanation

  return (
    <div className="render" style={{ backgroundColor: 'transparent' }}>
      <div className="render__container">
        {/* Category label (P3) */}
        {currentSet.category && (
          <div className="render__category">{currentSet.category}</div>
        )}

        {/* Statements (P1) */}
        <div className="render__statements">
          <div className={`render__statement render__statement--1 ${isRevealed && falseIndex === 0 ? 'render__statement--false' : ''}`}>
            <span className="render__number">1</span>
            <span className="render__text">{currentSet.statement1}</span>
          </div>

          <div className={`render__statement render__statement--2 ${isRevealed && falseIndex === 1 ? 'render__statement--false' : ''}`}>
            <span className="render__number">2</span>
            <span className="render__text">{currentSet.statement2}</span>
          </div>

          <div className={`render__statement render__statement--3 ${isRevealed && falseIndex === 2 ? 'render__statement--false' : ''}`}>
            <span className="render__number">3</span>
            <span className="render__text">{currentSet.statement3}</span>
          </div>
        </div>

        {/* Countdown timer (P2) */}
        {!isRevealed && countdownSeconds !== null && (
          <div className="render__timer">
            <div className="render__countdown">{countdownSeconds}</div>
          </div>
        )}

        {/* Explanation on reveal */}
        {showExplanation && (
          <div className="render__explanation">{currentSet.explanation}</div>
        )}
      </div>
    </div>
  )
}
