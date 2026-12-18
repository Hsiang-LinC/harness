---
name: acceptance
description: "Check an installed candidate of a product against journeys a person wrote, and save the verdict. Use for \"accept this release\" or \"run the acceptance journeys\"."
disable-model-invocation: false
---

# Acceptance

Verify only the journeys and expectations the person provided. Report defects without changing the product.

Read the request and any linked Linear work for the candidate identity, fresh install instructions and observable expectations. Ask for missing details.

1. **Install.** A fresh subagent, given only the request and linked work, installs the candidate in a new disposable clone outside every working tree and returns the clone's path, the installed identity, product entry point, disposable resources, and installation evidence. A different identity is `FAIL`: go to step 4.
2. **Drive.** A second fresh subagent that did not install it drives each journey with the [verifier prompt](verifier.md) and returns a verdict per criterion with evidence.
3. **Judge.** Rerun step 2, at most twice, for a criterion without a verdict. `PASS`: every criterion holds. `PASS+NOTES`: all hold, but the verifier found a defect or doubt no criterion names. `FAIL`: a criterion fails or could not be checked.
4. **Report.** Return the candidate, verdict, reviewer, each criterion’s verdict and evidence and findings. For tracked work, post the report on Linear and link it from the checkpoint. Preserve evidence before removing disposable resources.

Only the person accepts the result or authorizes release. Record their words separately.
