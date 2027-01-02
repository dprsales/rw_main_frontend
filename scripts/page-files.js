/**
 * Which script files each page needs, so that its html can ask for them together with the main file.
 * Pages load on demand (src/page.jsx). Without this a visitor waits for the main file first and for
 * the page after it. It is read from App.jsx and from the build itself, so there is no list to keep.
 */
export function pageFiles(app, bundle) {
  const chunks = Object.values(bundle).filter((file) => file.type === 'chunk')
  const byFile = new Map(chunks.map((chunk) => [chunk.fileName, chunk]))

  const collect = (chunk, found) => {
    if (!chunk || chunk.isEntry || found.has(chunk.fileName)) return found
    found.add(chunk.fileName)
    chunk.imports.forEach((name) => collect(byFile.get(name), found))
    return found
  }

  const pages = new Map()
  for (const [, name, code] of app.matchAll(/^const (\w+) = page\((.*(?:\n {2}.*)*)/gm)) {
    const found = new Set()
    for (const [, source] of code.matchAll(/import\('\.\/([^']+)'\)/g)) {
      const file = new RegExp(`[\\\\/]src[\\\\/]${source.replaceAll('/', '[\\\\/]')}\\.jsx?$`)
      collect(chunks.find((chunk) => file.test(chunk.facadeModuleId ?? '')), found)
    }
    pages.set(name, [...found])
  }

  const routes = [...app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)/g)]
    .filter(([, , name]) => pages.has(name))
    .map(([, route, name]) => ({
      fixed: !/[:*]/.test(route),
      pattern: new RegExp(`^${route.replace(/:\w+/g, '[^/]+').replace('*', '.*')}$`),
      files: pages.get(name),
    }))
    .sort((a, b) => b.fixed - a.fixed)

  return (address) => routes.find((route) => route.pattern.test(address))?.files ?? []
}
