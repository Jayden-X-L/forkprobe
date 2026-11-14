import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-tools'

export const name = 'forkprobe-candidate-tools'
export const inject = ['tools']

export function apply(ctx: Context): void {
  ctx.tools.restrict({ allow: [] })
}
