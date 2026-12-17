import { readFileSync } from 'node:fs'

const page = readFileSync('docs/index.html', 'utf8')
const links = [
  'https://github.com/iXnode-Pay/ixnode-merchant-sdk',
  'https://github.com/iXnode-Pay/codec-driver-kit',
  'https://github.com/iXnode-Pay/tg-settlement-bot-kit',
  'https://github.com/iXnode-Pay/pg-ledger-rls-blueprint',
]
const contacts = [
  'https://t.me/iXnode',
  'https://t.me/ixnode_news',
  'https://t.me/iXnode_chat',
]
const missing = [...links, ...contacts].filter((link) => !page.includes(link))
if (missing.length || !page.includes('@iXnode')) {
  console.log(JSON.stringify({ missing }, null, 2))
  process.exit(1)
}
console.log('overview page links the four samples and the public contacts')
