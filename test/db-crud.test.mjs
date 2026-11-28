import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, addRecord, deleteSubject } from '../lib/db.mjs'

test('SQLite 演示种子播种 + 3 组 8 指标 + 新建/写入/删除闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_DEFS.length, 8)
    assert.equal(boot.METRIC_GROUPS.length, 3)
    assert.equal(boot.profiles[0].id, 'gorlin-a')
    assert.equal(boot.profiles[1].id, 'gorlin-b')

    const created = createSubject(db, { name: '测试患者', ageYears: 28, geneVariantText: 'PTCH1 变异' })
    assert.equal(created.ok, true)
    assert.ok(created.profileKey.startsWith('gor-'))

    const rec = addRecord(db, {
      kind: 'lab',
      profileKey: created.profileKey,
      payload: { metricKey: 'vit_d_25oh', value: 32.5, date: '2026-11-28' },
    })
    assert.equal(rec.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
