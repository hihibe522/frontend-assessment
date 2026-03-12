// glob key 格式：相對於此檔案的路徑，即 '../assets/...'
// import.meta.glob 不支援 alias，key 格式固定為相對此檔案的路徑
const assetUrlMap = import.meta.glob('../assets/**/*', { eager: true, import: 'default' }) as Record<string, string>

// data.json 的路徑格式為 'assets/...' 或 './assets/...'，統一轉換成 glob key 格式
export function resolveAssetUrl(assetPath: string | undefined): string {
  if (!assetPath) return ''
  const key = `../${assetPath.replace(/^\.\//, '')}`
  const url = assetUrlMap[key]
  if (!url) {
    console.error(`找不到資源檔案: ${assetPath}`)
    return ''
  }
  return url
}

export function useAssetUrl() {
  return { resolveAssetUrl }
}
