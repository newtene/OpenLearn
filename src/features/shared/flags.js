// Rollback gates per plan.md section 7 and speech-plan.md.
// Toggling any flag hides its entry points while preserving all v2 stored records.
export const FEATURE_FLAGS = {
  review: true,
  rewards: true,
  speech: true,
  speechKokoro: true,
  speechPiper: true,
  speechKitten: true,
  speechGemini: true, // Optional BYOK cloud source; strictly excluded from Auto and local fallback
  weeklyGoals: true,
  backup: true,
  figureZoom: true,
  momentum: true,
  dave: true,
  flashcards: true,
}
