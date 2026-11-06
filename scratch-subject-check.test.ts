import { describe, it, expect } from 'vitest'
import { CreateDraftSchema } from '@agent/agentmail/schemas/draft'

describe('scratch: is the persisted draft row bounded?', () => {
    it('subject length accepted', () => {
        const big = 'x'.repeat(410_000)
        const r = CreateDraftSchema.safeParse({ subject: big, text: 'hi', to: ['a@b.com'] })
        console.log('410k subject accepted:', r.success, r.success ? '' : JSON.stringify(r.error.issues[0]))
        expect(true).toBe(true)
    })
    it('other caller fields', () => {
        for (const [name, payload] of [
            ['to x 5000', { to: Array.from({ length: 5000 }, (_, i) => `u${i}@b.com`), text: 'hi' }],
            ['labels x 5000', { labels: Array.from({ length: 5000 }, (_, i) => `l${i}`), text: 'hi' }],
            ['client_id 400k', { client_id: 'y'.repeat(400_000), text: 'hi' }],
        ] as const) {
            const r = CreateDraftSchema.safeParse(payload)
            console.log(name, '->', r.success ? 'ACCEPTED' : 'rejected: ' + r.error.issues[0].message)
        }
        expect(true).toBe(true)
    })
})
