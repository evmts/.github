import { Flow } from "@smthrs/flow"
import { Node } from "@smthrs/plan"
import { CiJob } from "@smthrs/sandbox"
import { Schema } from "effect"

const catalogValidator = CiJob.make("catalog-validator", {
  steps: [
    {
      name: "structural-catalog-check",
      run: "node scripts/validate-org-files.mjs",
      timeoutSeconds: 60,
    },
    {
      name: "live-urls-and-archive-check",
      run: "node scripts/validate-org-files.mjs --check-urls",
      timeoutSeconds: 180,
    },
  ],
})

export default Flow.make("catalog-sync", {
  description:
    "Daily evmts organization catalog, archive-status, and live URL verification via scripts/validate-org-files.mjs --check-urls.",
  capabilities: ["sandbox:job"],
  modelInvocable: true,
  payload: {
    run: Schema.String,
    repo: Schema.String,
    sha: Schema.String,
    ref: Schema.String,
    event: Schema.String,
  },
  success: Schema.Struct({
    catalogValidator: CiJob.Result,
  }),
  body: (target) =>
    Node.all({
      catalogValidator: catalogValidator.call(target),
    }),
})
