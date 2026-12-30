# AgentEval

[![CI](https://github.com/PavanKalyan-1718/AgentEval/actions/workflows/test.yml/badge.svg)](https://github.com/PavanKalyan-1718/AgentEval/actions)

Keep booking-policy enforcement outside the model.

**Status: working local implementation. See limitations below.**

![Implemented architecture](architecture.svg)

## Run and verify

```sh
npm ci && npm test && npm run eval
```

## Verified evidence

3 unit tests; 100 deterministic synthetic policy cases passed. These are not LLM task-success measurements.

## Architecture and decisions

Typed request → Policy / budget → Proposal → Human approval → Mock booking.

The small local core isolates correctness invariants before introducing network services. Tests run without cloud accounts or credentials. All sample inputs are synthetic; employer/client code and data are excluded. This repository contains project code, not employer implementation details.

## Scope still to build

LLM planner, ten tools, real email negotiation, persistent audit storage, PostgreSQL/Redis, model cost routing, and regression comparison against a previous run are not implemented.

## Next engineering milestone

Add integration tests and realistic failure injection before introducing the distributed components above. Keep benchmark inputs, hardware, methodology, and raw output with any future performance claim. Do not replace missing measurements with target numbers.
