export function withAppBase(path: string, baseURL: string) {
  void baseURL
  const base = '/cubeacademy'
  const normalized = path.replace(/^\/+/, '').replace(/^reference\/(f2l|oll|pll)\.pdf$/i, 'reference/$1')
  const suffix = normalized
  if (!suffix) return `${base}/`
  return `${base}/${suffix}`
}
