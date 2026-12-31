// Reads the API reference from the packages' own types and comments.
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { marked } from 'marked'
import ts from 'typescript'

const packages = resolve(process.cwd(), '../../packages')

export type ApiMember = {
  name: string
  type: string
  default?: string
  html: string
}

export type ApiEntry = {
  name: string
  importCode: string
  signature?: string
  html: string
}

function getDocs(symbol: ts.Symbol, checker: ts.TypeChecker) {
  const text = ts.displayPartsToString(symbol.getDocumentationComment(checker))
  if (!text) throw new Error(`${symbol.name} needs a comment for the docs.`)
  return marked.parse(text, { async: false })
}

/** Loads each file that people can import from a package. */
function loadPackage(folder: string) {
  const root = `${packages}/${folder}`
  const manifest = JSON.parse(readFileSync(`${root}/package.json`, 'utf8')) as {
    name: string
    exports: Record<string, unknown>
  }
  const entries = Object.keys(manifest.exports)
    .filter((path) => path !== '.')
    .map((path) => {
      const file = [`${root}/src/${path}.ts`, `${root}/src/${path}.tsx`].find(
        existsSync,
      )
      if (!file) throw new Error(`${manifest.name} has no file for ${path}.`)
      return { file, path: `${manifest.name}/${path.slice(2)}` }
    })
  const program = ts.createProgram(
    entries.map(({ file }) => file),
    {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      noEmit: true,
      strict: true,
      target: ts.ScriptTarget.ESNext,
    },
  )
  const checker = program.getTypeChecker()
  const symbols = entries.flatMap(({ file, path }) => {
    const source = program.getSourceFile(file)
    const module = source && checker.getSymbolAtLocation(source)
    if (!module) throw new Error(`${file} exports nothing.`)
    return checker.getExportsOfModule(module).map((symbol) => ({
      name: symbol.name,
      path,
      symbol:
        symbol.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(symbol)
          : symbol,
    }))
  })
  return { checker, symbols }
}

/** Gets the functions or components that a package exports. */
export function getApi(folder: string): ApiEntry[] {
  const { checker, symbols } = loadPackage(folder)
  return symbols.flatMap(({ name, path, symbol }) => {
    const declaration = symbol.valueDeclaration
    if (!declaration) return []
    const entry = {
      name,
      importCode: `import { ${name} } from '${path}'`,
      html: getDocs(symbol, checker),
    }
    // Vue components aren't functions.
    if (!ts.isFunctionDeclaration(declaration)) return [entry]
    const parameters = declaration.parameters
      .map((parameter) => `\n  ${parameter.getText()},`)
      .join('')
    const list = parameters && `${parameters}\n`
    const returns = declaration.type?.getText() ?? 'void'
    return [{ ...entry, signature: `${name}(${list}): ${returns}` }]
  })
}

/** Gets the properties of a type that a package's file declares. */
export function getMembers(
  folder: string,
  file: string,
  typeName: string,
): ApiMember[] {
  const program = ts.createProgram([`${packages}/${folder}/src/${file}`], {
    strict: true,
    target: ts.ScriptTarget.ESNext,
  })
  const checker = program.getTypeChecker()
  const source = program.getSourceFile(`${packages}/${folder}/src/${file}`)
  const declaration = source?.statements.find(
    (node): node is ts.TypeAliasDeclaration =>
      ts.isTypeAliasDeclaration(node) && node.name.text === typeName,
  )
  if (!declaration) throw new Error(`${file} has no ${typeName}.`)
  return checker
    .getTypeAtLocation(declaration)
    .getProperties()
    .map((symbol) => {
      const property = symbol.valueDeclaration as ts.PropertySignature
      return {
        name: symbol.name,
        type: property.type?.getText().replace(/\s+/g, ' ') ?? '',
        html: getDocs(symbol, checker),
      }
    })
}

/** Gets each setting with the default that the library starts from. */
export function getSettings(): ApiMember[] {
  const folder = 'focus-tracker-js'
  const text = readFileSync(
    `${packages}/${folder}/src/internal/baseConfiguration.ts`,
    'utf8',
  )
  return getMembers(
    folder,
    'internal/FocusRingConfiguration.ts',
    'FocusRingConfiguration',
  ).map((member) => {
    const value = new RegExp(`^  ${member.name}: (.+),$`, 'm').exec(text)?.[1]
    if (!value) throw new Error(`${member.name} has no default.`)
    return { ...member, default: value }
  })
}
