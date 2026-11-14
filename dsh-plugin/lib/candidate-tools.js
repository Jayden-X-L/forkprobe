export const name = 'forkprobe-candidate-tools';
export const inject = ['tools'];
export function apply(ctx) {
    ctx.tools.restrict({ allow: [] });
}
