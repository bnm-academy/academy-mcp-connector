# Architecture & Built Environment Academy — MCP connector

A remote [Model Context Protocol](https://modelcontextprotocol.io) server with 14 stateless tools for architecture, BIM/Revit, construction management and academic quality work. Published by **BNM**. Not affiliated with or endorsed by Anthropic, Autodesk, QS or any regulator.

- **Endpoint:** `https://academy-mcp-connector.bnm-academy.workers.dev/mcp` (Streamable HTTP, stateless JSON responses)
- **Sign-in:** none. The tools store nothing and connect to nothing.
- **Companion plugin:** the Architecture & Built Environment Academy skills plugin (`bnm-academy/architecture-built-environment-academy`).

## Tools

All tools are read-only, non-destructive, idempotent and closed-world.

| Tool | What it does |
|---|---|
| `academy_capabilities` | Scope, tool list and what is not connected |
| `create_revit_architecture_qa_checklist` | Revit Architecture review checklist for a declared release and stage (does not open RVT files) |
| `create_revit_parameter_plan` | Governed shared-parameter register |
| `create_bim_execution_plan_outline` | Project-specific BEP outline |
| `validate_ifc_exchange_manifest` | Completeness check of a declared IFC exchange manifest |
| `validate_room_area_schedule` | Missing names/codes, invalid areas, total vs target |
| `validate_boq_arithmetic` | Recalculates quantity × rate and flags variances |
| `create_accreditation_evidence_plan` | Framework-specific evidence register scaffold |
| `create_course_outcome_matrix` | OBE course outcome / assessment matrix |
| `create_project_stage_gate_checklist` | Generic stage-gate review |
| `create_project_risk_register` | 5×5 probability × impact scoring and banding |
| `create_post_occupancy_survey` | Non-identifying POE survey outline |
| `create_facility_maintenance_plan` | Preventive/predictive maintenance scaffold |
| `create_specification_outline` | Performance-specification section outline |

## Examples

1. *"Check the arithmetic in this BOQ: Concrete 10 m³ at ₹6,500 = ₹65,000; Steel 2.5 t at ₹72,000 = ₹1,70,000."* → `validate_boq_arithmetic` flags a ₹10,000 shortfall on the steel line.
2. *"Make a Revit 2026 QA checklist for developed design: plans, sections, door schedule, IFC export."* → `create_revit_architecture_qa_checklist`.
3. *"Build a risk register for a campus project: delay (probability 4, impact 5), cost overrun (3, 4)."* → `create_project_risk_register` scores and ranks them.

## Limits and responsibility

Outputs are planning aids. They do not certify designs, codes, quantities, costs, accreditation or rankings. Professional and institutional sign-off is required.

## Privacy

See [PRIVACY.md](PRIVACY.md). In short: nothing is stored, no sign-in, no tracking; Cloudflare hosts the service.

## Support

+91 98006 01411 (BNM). See also [SECURITY.md](SECURITY.md).

## Deployment

Cloudflare Workers, deployed from this repository's `main` branch. `src/tools.js` holds the tool schemas; `src/handlers.js` the tool logic; `src/index.js` the MCP transport.

## Licence

MIT. See [LICENSE](LICENSE).
