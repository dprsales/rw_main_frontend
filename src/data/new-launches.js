/**
 * Projects the team marks as a new launch, by slug. Shown with a "New launch" tag and in the
 * New launch section and filter on area pages.
 *
 * Add a slug only when the team has confirmed it is a recent launch AND its TG-RERA number is
 * approved (the area pages promise we never show a pre-launch project without RERA approval).
 * Remove it once the launch phase is over. A project with its occupancy certificate is never
 * treated as a new launch, even if listed here.
 *
 * Kept on the website until the admin has a "new launch" switch like the existing OC switch.
 */
export const NEW_LAUNCHES = [
  // 'project-slug',
]
