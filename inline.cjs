// Produce a single self-contained index.html from the Vite build, so the app
// can be dropped on any static host (or opened straight from a file) with no
// build step, no server and no asset folder.
const fs = require('fs')
const path = require('path')

const dist = path.join(__dirname, '..', 'dist')
const out = path.join(__dirname, '..', 'dist-single')
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const jsPath = (html.match(/src="\.?\/?(assets\/[^"]+\.js)"/) || [])[1]
const cssPath = (html.match(/href="\.?\/?(assets\/[^"]+\.css)"/) || [])[1]
if (!jsPath || !cssPath) throw new Error('could not find built assets in dist/index.html')

const js = fs.readFileSync(path.join(dist, jsPath), 'utf8')
const css = fs.readFileSync(path.join(dist, cssPath), 'utf8')
if (js.includes('</script')) throw new Error('bundle contains </script, cannot inline safely')

// Use replacer functions: a replacement string would expand $& sequences
// that appear inside the minified bundle.
let single = html
  .replace(/<script[^>]*src="\.?\/?assets\/[^"]+\.js"[^>]*><\/script>/, () => `<script type="module">\n${js}\n</script>`)
  .replace(/<link[^>]*href="\.?\/?assets\/[^"]+\.css"[^>]*>/, () => `<style>\n${css}\n</style>`)

fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(path.join(out, 'index.html'), single)
console.log('single file:', path.join(out, 'index.html'), (single.length / 1024).toFixed(1) + ' KB')
