/**
 * Marketplace-groen (zoals de homepage): primaire kleur, focusring, sidebar en de
 * brand-kleuren (logo, badges). Ook Clerk (inloggen/registreren) leest deze variabelen.
 */
export const GROEN_THEMA = `
:root {
  --primary: #166534; --ring: #166534;
  --sidebar-primary: #166534; --sidebar-ring: #166534;
  --sidebar-accent: #f0fdf4; --sidebar-accent-foreground: #14532d;
  --brand-50: #f0fdf4; --brand-100: #dcfce7;
  --brand-600: #166534; --brand-700: #14532d;
}
.dark {
  --primary: #86efac; --primary-foreground: #0b1220; --ring: #86efac;
  --sidebar-primary: #86efac; --sidebar-primary-foreground: #0b1220;
  --sidebar-accent: #052e16; --sidebar-accent-foreground: #bbf7d0;
}`;

export function GreenTheme() {
  return <style>{GROEN_THEMA}</style>;
}

/** Achtergrond van de inlog-/registratiepagina's: lichtgroen naar wit, zoals de homepage. */
export const AUTH_BG = "bg-linear-to-b from-[#f0fdf4] to-background";
