/**
 * Home page content that editors will control from the CMS in Phase 3.
 * Anything left empty is hidden on the site.
 */
export type AlertNotice = { message: string; href?: string } | null;

/**
 * The moving orange strip near the top of the home page. Use it for a short
 * update. Set it to null to hide the strip.
 */
export const movingUpdate = "HAPPY NEW YEAR 2027" as string | null;

export const urgentNotice = null as AlertNotice;
export const impactFigures: { value: string; label: string }[] = [];
export const partners: { name: string; href: string }[] = [];
