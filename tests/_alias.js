import { register } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const srcRoot = path.resolve(process.cwd(), 'src')
const srcUrl = pathToFileURL(srcRoot + path.sep).href

const hookSource = `
export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith('@/')) {
    const mapped = new URL(specifier.slice(2), ${JSON.stringify(srcUrl)}).href;
    return nextResolve(mapped, context);
  }
  return nextResolve(specifier, context);
}
`

register(`data:text/javascript;base64,${Buffer.from(hookSource).toString('base64')}`)
