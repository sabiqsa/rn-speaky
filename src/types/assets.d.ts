// Metro turns image imports into an asset id.
declare module '*.png' {
  const source: number;
  export default source;
}

declare module '*.svg' {
  const source: number;
  export default source;
}
