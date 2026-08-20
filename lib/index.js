import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "蛋糕模具换算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cake_pan",
    description: "蛋糕模具换算：按参数精确计算，返回详细结果。",
    parameters: {"from_cm":{"type":"number","required":true,"description":"原模具直径（厘米）"},"to_cm":{"type":"number","required":true,"description":"目标模具直径（厘米）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const from = Number(a.from_cm), to = Number(a.to_cm);
  const ratio = (to * to) / (from * from);
  return { output: { from_cm: from, to_cm: to, batter_multiplier: r2(ratio), note: "圆形蛋糕模按面积换算：材料倍数=(目标直径/原直径)²。6寸→8寸×1.78倍。方模按长×宽比较。" } };
})(args),
  }));
}

export { apply, inject, name };
