/**
 * Instance store hooks — shared state between Settings and Render views.
 *
 * Each hook wraps `createUseInstanceStoreState` from the TelemetryOS SDK.
 * Returns `[isLoading, value, setValue]` — identical API in both views.
 *
 * The hooks below are common appearance settings included in every app.
 * Add app-specific hooks after the "App-specific" section marker.
 */

import { createUseInstanceStoreState, createUseApplicationStoreState } from '@telemetryos/sdk/react'

// ── Appearance (common to all apps) ─────────────────────────────────────────

/** Controls rem scaling via useUiScaleToSetRem(). Range: 1-3. */
export const useUiScaleStoreState = createUseInstanceStoreState<number>('ui-scale', 1)

/** Multiplier for outer padding on the render container. Range: 0-3. */
export const usePagePaddingStoreState = createUseInstanceStoreState<number>('page-padding', 1)

/** Active theme key — must match a key in themes.ts. */
export const useThemeStoreState = createUseInstanceStoreState<string>('theme', 'telemetryos')

/** Entrance animation style: 'flip' | 'fade' | 'fade-in' | 'scale' | 'zoom' | 'slide' | 'drop' | 'bounce' | 'rise' | 'unfold' | 'blur' | 'glitch' | 'none'. */
export const useAnimationStoreState = createUseInstanceStoreState<string>('animation', 'flip')

/** When false, the render view uses a transparent background (for layering on devices). */
export const useShowBackgroundStoreState = createUseInstanceStoreState<boolean>('show-background', true)

// ── App-specific ────────────────────────────────────────────────────────────

/** Question set with three statements, false index, explanation, and category. */
export interface QuestionSet {
  id: string
  statement1: string
  statement2: string
  statement3: string
  falseIndex: number // 0, 1, or 2
  explanation: string
  category: string
}

/** Array of question sets. */
export const useQuestionSetsStoreState = createUseInstanceStoreState<QuestionSet[]>('question-sets', [
  {
    id: 'qs-1',
    statement1: 'This is the first statement',
    statement2: 'This is the false statement',
    statement3: 'This is the third statement',
    falseIndex: 1,
    explanation: 'The second statement is false.',
    category: 'Sample Question',
  },
])

/** Reveal delay in seconds after countdown. Range: 5-30. Default: 10. */
export const useRevealDelayStoreState = createUseInstanceStoreState<number>('reveal-delay', 10)

/** Hold time in seconds after reveal before advancing. Range: 3-10. Default: 5. */
export const useRevealHoldTimeStoreState = createUseInstanceStoreState<number>('reveal-hold-time', 5)

/** Text color (for statements). */
export const useTextColorStoreState = createUseInstanceStoreState<string>('text-color', '#ffffff')

/** Background color. */
export const useBackgroundColorStoreState = createUseInstanceStoreState<string>('background-color', '#000000')

/** Background transparency: 0 (fully transparent) to 100 (fully opaque). */
export const useBackgroundTransparencyStoreState = createUseInstanceStoreState<number>('background-transparency', 100)
