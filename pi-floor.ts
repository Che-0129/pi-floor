import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
    pi.on("before_provider_request", (event, ctx) => {
        if (ctx.model?.provider !== "openrouter") return;

        const payload = event.payload as { model?: unknown };
        const model = payload.model;
        if (typeof model !== "string") return;

        if (model.slice(model.lastIndexOf("/") + 1).includes(":")) return;

        return { ...payload, model: `${model}:floor` };
    });
}
