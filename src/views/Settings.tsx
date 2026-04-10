/**
 * Settings view — Two Truths and a Lie configuration UI
 *
 * Operators can configure question sets, reveal timing, and appearance.
 */

import {
  SettingsContainer,
  SettingsField,
  SettingsHint,
  SettingsInputFrame,
  SettingsLabel,
  SettingsSection,
  SettingsSliderFrame,
} from '@telemetryos/sdk/react'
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
  type QuestionSet,
} from '../hooks/store'
import { themes } from '../themes'

export function Settings() {
  // ── Common appearance controls ───────────────────────────────────────
  const [isLoadingTheme, themeName, setThemeName] = useThemeStoreState()
  const [isLoadingScale, uiScale, setUiScale] = useUiScaleStoreState()
  const [isLoadingPadding, pagePadding, setPagePadding] = usePagePaddingStoreState()
  const [isLoadingAnim, animation, setAnimation] = useAnimationStoreState()
  const [isLoadingBg, showBackground, setShowBackground] = useShowBackgroundStoreState()

  // ── Two Truths specific controls ────────────────────────────────────
  const [isLoadingSets, questionSets, setQuestionSets] = useQuestionSetsStoreState()
  const [isLoadingRevealDelay, revealDelay, setRevealDelay] = useRevealDelayStoreState()
  const [isLoadingHoldTime, holdTime, setHoldTime] = useRevealHoldTimeStoreState()
  const [isLoadingTextColor, textColor, setTextColor] = useTextColorStoreState()
  const [isLoadingBgColor, backgroundColor, setBackgroundColor] = useBackgroundColorStoreState()
  const [isLoadingBgTransparency, backgroundTransparency, setBackgroundTransparency] =
    useBackgroundTransparencyStoreState()

  // ── Local editing state (for first question set in mockup) ───────────
  const currentSet = questionSets[0] || {
    id: 'qs-1',
    statement1: '',
    statement2: '',
    statement3: '',
    falseIndex: 0,
    explanation: '',
    category: '',
  }

  const updateCurrentSet = (updates: Partial<QuestionSet>) => {
    const updated = { ...currentSet, ...updates }
    setQuestionSets([updated, ...questionSets.slice(1)])
  }

  const isLoading = isLoadingTheme || isLoadingScale || isLoadingPadding || isLoadingAnim || isLoadingBg

  return (
    <SettingsContainer>
      {/* ── Question Content ────────────────────────────────────────────── */}

      <SettingsSection title="Question Set (Mockup)">
        <SettingsHint>Stage 1: Editing the first question set as a sample.</SettingsHint>

        <SettingsField>
          <SettingsLabel>Category (optional)</SettingsLabel>
          <SettingsInputFrame>
            <input
              type="text"
              placeholder="e.g., About Our Company"
              value={currentSet.category}
              onChange={(e) => updateCurrentSet({ category: e.target.value })}
              disabled={isLoadingSets}
            />
          </SettingsInputFrame>
          <SettingsHint>Appears above statements for context</SettingsHint>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Statement 1</SettingsLabel>
          <SettingsInputFrame>
            <textarea
              placeholder="Enter first statement (max 200 characters)"
              value={currentSet.statement1}
              onChange={(e) => updateCurrentSet({ statement1: e.target.value.slice(0, 200) })}
              disabled={isLoadingSets}
              maxLength={200}
              style={{ minHeight: '60px', fontFamily: 'monospace' }}
            />
          </SettingsInputFrame>
          <SettingsHint>{currentSet.statement1.length}/200 characters</SettingsHint>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Statement 2</SettingsLabel>
          <SettingsInputFrame>
            <textarea
              placeholder="Enter second statement (max 200 characters)"
              value={currentSet.statement2}
              onChange={(e) => updateCurrentSet({ statement2: e.target.value.slice(0, 200) })}
              disabled={isLoadingSets}
              maxLength={200}
              style={{ minHeight: '60px', fontFamily: 'monospace' }}
            />
          </SettingsInputFrame>
          <SettingsHint>{currentSet.statement2.length}/200 characters</SettingsHint>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Statement 3</SettingsLabel>
          <SettingsInputFrame>
            <textarea
              placeholder="Enter third statement (max 200 characters)"
              value={currentSet.statement3}
              onChange={(e) => updateCurrentSet({ statement3: e.target.value.slice(0, 200) })}
              disabled={isLoadingSets}
              maxLength={200}
              style={{ minHeight: '60px', fontFamily: 'monospace' }}
            />
          </SettingsInputFrame>
          <SettingsHint>{currentSet.statement3.length}/200 characters</SettingsHint>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Which statement is false?</SettingsLabel>
          <SettingsInputFrame>
            <select
              value={currentSet.falseIndex}
              onChange={(e) => updateCurrentSet({ falseIndex: Number(e.target.value) })}
              disabled={isLoadingSets}
            >
              <option value={0}>Statement 1</option>
              <option value={1}>Statement 2</option>
              <option value={2}>Statement 3</option>
            </select>
          </SettingsInputFrame>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Explanation (optional)</SettingsLabel>
          <SettingsInputFrame>
            <textarea
              placeholder="Shown when false statement is revealed"
              value={currentSet.explanation}
              onChange={(e) => updateCurrentSet({ explanation: e.target.value })}
              disabled={isLoadingSets}
              style={{ minHeight: '60px', fontFamily: 'monospace' }}
            />
          </SettingsInputFrame>
          <SettingsHint>Brief explanation of why the selected statement is false</SettingsHint>
        </SettingsField>
      </SettingsSection>

      {/* ── Timing ──────────────────────────────────────────────────────── */}

      <SettingsSection title="Timing">
        <SettingsField>
          <SettingsLabel>Reveal Delay (seconds)</SettingsLabel>
          <SettingsSliderFrame>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={revealDelay}
              onChange={(e) => setRevealDelay(Number(e.target.value))}
              disabled={isLoadingRevealDelay}
            />
          </SettingsSliderFrame>
          <SettingsHint>{revealDelay}s countdown before revealing the false statement</SettingsHint>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Reveal Hold Time (seconds)</SettingsLabel>
          <SettingsSliderFrame>
            <input
              type="range"
              min="3"
              max="10"
              step="1"
              value={holdTime}
              onChange={(e) => setHoldTime(Number(e.target.value))}
              disabled={isLoadingHoldTime}
            />
          </SettingsSliderFrame>
          <SettingsHint>{holdTime}s to display answer before advancing</SettingsHint>
        </SettingsField>
      </SettingsSection>

      {/* ── Colors ──────────────────────────────────────────────────────── */}

      <SettingsSection title="Colors">
        <SettingsField>
          <SettingsLabel>Text Color</SettingsLabel>
          <SettingsInputFrame>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              disabled={isLoadingTextColor}
            />
          </SettingsInputFrame>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Background Color</SettingsLabel>
          <SettingsInputFrame>
            <input
              type="color"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
              disabled={isLoadingBgColor}
            />
          </SettingsInputFrame>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Background Opacity</SettingsLabel>
          <SettingsSliderFrame>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={backgroundTransparency}
              onChange={(e) => setBackgroundTransparency(Number(e.target.value))}
              disabled={isLoadingBgTransparency}
            />
          </SettingsSliderFrame>
          <SettingsHint>{backgroundTransparency}% opacity (0 = transparent, 100 = solid)</SettingsHint>
        </SettingsField>
      </SettingsSection>

      {/* ── Appearance (common to all apps) ────────────────────────────── */}

      <SettingsSection title="Appearance">
        <SettingsField>
          <SettingsLabel>Theme</SettingsLabel>
          <SettingsInputFrame>
            <select
              disabled={isLoading}
              value={themeName}
              onChange={(e) => setThemeName(e.target.value)}
            >
              {Object.entries(themes).map(([key, theme]) => (
                <option key={key} value={key}>
                  {theme.label}
                </option>
              ))}
            </select>
          </SettingsInputFrame>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>UI Scale</SettingsLabel>
          <SettingsSliderFrame>
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={uiScale}
              onChange={(e) => setUiScale(Number(e.target.value))}
              disabled={isLoading}
            />
          </SettingsSliderFrame>
          <SettingsHint>{uiScale.toFixed(1)}x scale</SettingsHint>
        </SettingsField>

        <SettingsField>
          <SettingsLabel>Page Padding</SettingsLabel>
          <SettingsSliderFrame>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={pagePadding}
              onChange={(e) => setPagePadding(Number(e.target.value))}
              disabled={isLoading}
            />
          </SettingsSliderFrame>
          <SettingsHint>{pagePadding.toFixed(1)}x padding</SettingsHint>
        </SettingsField>
      </SettingsSection>
    </SettingsContainer>
  )
}
