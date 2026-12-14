/**
 * Proves the appearances added to the question-type registry from the ODK
 * documents (date `buddhist`, barcode `front`, the select appearances on the
 * from-file selects) round-trip through the EXISTING engine with no writer,
 * reader, serializer or parser change: XLSForm write→read, XForm
 * serialize→parse, and a canonically stable re-serialize. Each XForm
 * attribute matches what pyxform 4.5.0 writes for the same XLSForm row.
 */
import { describe, expect, it } from 'vitest'

import { flatten } from '@/core/model/ops'
import type { FormDocument, FormNode } from '@/core/model/types'
import { getQuestionType } from '@/core/registry/question-types'
import { validateDocument } from '@/core/validate'
import { parseXForm } from '@/core/xform/parser'
import { serializeXForm } from '@/core/xform/serializer'
import { readXlsForm, writeXlsForm } from '@/core/xlsform'

import { doc, q } from '../helpers/doc-builders'
import { canonicalizeXForm } from '../helpers/xml-canonicalize'

interface Case {
  type: string
  name: string
  appearance: string
  /** XForm body element that pyxform 4.5.0 writes the appearance on. */
  element: 'input' | 'select1' | 'select'
  itemsetFile?: string
}

const CASES: Case[] = [
  { type: 'date', name: 'd_buddhist', appearance: 'buddhist', element: 'input' },
  { type: 'barcode', name: 'b_front', appearance: 'front', element: 'input' },
  { type: 'select_one_from_file', name: 'f_minimal', appearance: 'minimal', element: 'select1', itemsetFile: 'places.csv' },
  { type: 'select_one_from_file', name: 'f_search', appearance: 'search', element: 'select1', itemsetFile: 'places.csv' },
  { type: 'select_one_from_file', name: 'f_pack', appearance: 'columns-pack no-buttons', element: 'select1', itemsetFile: 'places.csv' },
  { type: 'select_multiple_from_file', name: 'm_minimal', appearance: 'minimal', element: 'select', itemsetFile: 'places.csv' },
  { type: 'select_multiple_from_file', name: 'm_columns', appearance: 'columns-3', element: 'select', itemsetFile: 'places.csv' },
]

const sample = (withAppearances = true): FormDocument =>
  doc({
    title: 'Appearances',
    formId: 'appearances',
    children: CASES.map((c) =>
      q(c.type, c.name, c.name, {
        body: withAppearances ? { appearance: c.appearance } : {},
        ...(c.itemsetFile !== undefined ? { itemsetFile: c.itemsetFile } : {}),
      })
    ),
  })

const toArrayBuffer = (bytes: Uint8Array): ArrayBuffer =>
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer

const findByName = (nodes: FormNode[], name: string): FormNode | undefined =>
  flatten(nodes).find((n) => n.name === name)

/** The registry token of an appearance value: `columns-3` → `columns-n`. */
const registryName = (token: string): string => (/^columns-\d+$/.test(token) ? 'columns-n' : token)

describe('registry appearances from the ODK documents', () => {
  it('lists each tested appearance in the registry', () => {
    for (const c of CASES) {
      const names = (getQuestionType(c.type)?.appearances ?? []).map((a) => a.name)
      for (const token of c.appearance.split(' ')) {
        expect(names, `${c.type}/${token}`).toContain(registryName(token))
      }
    }
  })

  it('gives the from-file selects the same appearances as the internal selects', () => {
    const names = (type: string) => (getQuestionType(type)?.appearances ?? []).map((a) => a.name)
    expect(names('select_one_from_file')).toEqual(names('select_one'))
    expect(names('select_multiple_from_file')).toEqual(names('select_multiple'))
    expect(names('select_multiple_from_file')).not.toContain('quick')
  })

  it('survives XLSForm write→read', async () => {
    const bytes = await writeXlsForm(sample())
    const { document } = await readXlsForm(toArrayBuffer(bytes))
    for (const c of CASES) {
      const node = findByName(document.children, c.name)
      expect(node?.kind === 'question' ? node.type : undefined, c.name).toBe(c.type)
      expect(node?.body.appearance, c.name).toBe(c.appearance)
    }
  })

  it('serializes the appearance attribute on the element pyxform 4.5.0 uses', () => {
    const { xml } = serializeXForm(sample())
    for (const c of CASES) {
      const element = new RegExp(`<${c.element} [^>]*ref="/data/${c.name}"[^>]*>`).exec(xml)?.[0]
      expect(element, c.name).toBeDefined()
      expect(element, c.name).toContain(`appearance="${c.appearance}"`)
    }
  })

  it('survives XForm serialize→parse and re-serializes canonically identical', () => {
    const first = serializeXForm(sample())
    const parsed = parseXForm(first.xml)
    for (const c of CASES) {
      expect(findByName(parsed.document.children, c.name)?.body.appearance, c.name).toBe(c.appearance)
    }
    const second = serializeXForm(parsed.document)
    expect(canonicalizeXForm(second.xml)).toBe(canonicalizeXForm(first.xml))
  })

  it('raises no problem that the same form without the appearances does not raise', () => {
    const codes = (d: FormDocument) => validateDocument(d).map((i) => `${i.code} ${i.message}`).sort()
    expect(codes(sample())).toEqual(codes(sample(false)))
  })
})
