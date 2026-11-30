/**
 * The résumé's data that has no collection of its own.
 *
 * Everything else on `/resume/` is read from the content collections: the roles
 * and their one-line claims come from `src/content/experience/*.md` (`resume:`),
 * the projects from `src/content/projects/*.md`, and the summary from
 * `src/content/pages/home.md`. A degree and a toolchain are not pages and not
 * articles, so they live here — one copy, next to the page that prints them.
 */

export const education = [
  {
    school: 'Chapman University',
    degree: 'B.S. Computer Science, minor in Psychology',
    years: '2021 to 2023',
  },
] as const;

/**
 * The toolchain, by what it is for. Only what the work above actually uses:
 * the firmware is QMK (C), the store and configurator are TypeScript, the proxy
 * network is Go, the shop is Fusion 360 and a 3-axis mill.
 */
export const toolbelt = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'C (QMK)', 'Java'],
  },
  {
    label: 'Systems',
    items: ['Linux', 'Node.js', 'SQLite', 'Astro', 'TCP/IP and DNS'],
  },
  {
    label: 'Fabrication',
    items: ['Fusion 360 and CAM', '3-axis CNC', 'Fiber laser', 'FDM, SLA and SLS printing'],
  },
  {
    label: 'Electronics',
    items: ['QMK firmware', 'PCB bring-up', 'Soldering', 'Raspberry Pi'],
  },
] as const;
