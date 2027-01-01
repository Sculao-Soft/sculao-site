/** O lápis das artes, com 406 x 62. A ponta está em (0, 31). */
export function PencilShape() {
  return (
    <>
      <path d="M0 31L74 0V62Z" fill="#f6d9b4" />
      <path d="M0 31L27 19.7V42.3Z" fill="var(--sc-ink-primary)" />
      <path d="M74 0H330V62H74Z" fill="var(--sc-ink-primary)" />
      <path d="M74 20.5H330V41.5H74Z" fill="#35333b" />
      <path d="M330 0H362V62H330Z" fill="var(--sc-border-chrome)" />
      <path
        d="M362 0H388A18 18 0 0 1 406 18V44A18 18 0 0 1 388 62H362Z"
        fill="var(--sc-mosaic-pink)"
      />
    </>
  );
}
