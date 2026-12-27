import sre from 'speech-rule-engine'
import base from 'speech-rule-engine/lib/mathmaps/base.json?raw'
import en from 'speech-rule-engine/lib/mathmaps/en.json?raw'
import { createRuleReader } from './equationRules.js'

// Register the local loader during module evaluation, before SRE's automatic
// startup can select its default network loader.
const read = createRuleReader(sre, { base, en })
let pending = read([], 'natural').catch(() => {})
self.onmessage = ({ data: { id, expressions, mode } }) => {
  pending = pending.then(() => read(expressions, mode))
    .then(results => self.postMessage({ id, results }))
    .catch(() => self.postMessage({ id, results: [] }))
}
