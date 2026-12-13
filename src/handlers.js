// Tool implementations. Stateless: every call works only on its own arguments
// and nothing is stored. Ported from the BNM Academy Python connector (v3.0.2).

export const RELEASE = "3.1.0";

class ToolError extends Error {}

function clean(value, field, maxLen = 500) {
  const v = (value ?? "").toString().trim();
  if (!v) throw new ToolError(`${field} is required.`);
  if (v.length > maxLen) throw new ToolError(`${field} exceeds ${maxLen} characters.`);
  return v;
}

function round(x, n) {
  const f = 10 ** n;
  return Math.round(x * f) / f;
}

function toNumber(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : NaN;
  if (typeof v === "string" && v.trim() !== "") return Number(v);
  return NaN;
}

function list(v, field, min, max, msg) {
  if (!Array.isArray(v) || v.length < min || v.length > max) throw new ToolError(msg ?? `Provide between ${min} and ${max} ${field}.`);
  return v;
}

const H = {};

H.academy_capabilities = () => ({
  name: "Architecture & Built Environment Academy",
  release: RELEASE,
  domains: [
    "architecture and specialist building typologies", "interior and landscape architecture",
    "urban and regional planning", "building science and performance", "structures and civil interfaces",
    "building services and life safety", "BIM, Revit and openBIM", "construction and project management",
    "quantity surveying and commercial management", "higher education and institutional quality",
    "research, student lifecycle and global benchmarking", "asset, facilities and campus management",
  ],
  tools: [
    "academy_capabilities", "create_revit_architecture_qa_checklist", "create_revit_parameter_plan",
    "create_bim_execution_plan_outline", "validate_ifc_exchange_manifest", "validate_room_area_schedule",
    "validate_boq_arithmetic", "create_accreditation_evidence_plan", "create_course_outcome_matrix",
    "create_project_stage_gate_checklist", "create_project_risk_register", "create_post_occupancy_survey",
    "create_facility_maintenance_plan", "create_specification_outline",
  ],
  not_connected: [
    "Native RVT model editing or inspection", "Autodesk Construction Cloud / APS accounts",
    "Live statutory-code database", "University ERP/SIS/LMS", "Live price/rate feeds",
    "Professional certification or authority approval",
  ],
  privacy: "No database or storage: arguments are processed in memory for the single request and discarded. The hosting provider (Cloudflare) processes connection metadata under its own terms. Do not send personal, student or confidential client data.",
});

H.create_revit_architecture_qa_checklist = (a) => {
  const version = clean(a.revit_version, "revit_version", 80);
  const stage = clean(a.project_stage, "project_stage", 100);
  list(a.deliverables, "deliverables", 1, 30, "Provide between 1 and 30 deliverables.");
  const items = [
    ["Project setup", "Confirm exact Revit release/build, template, units, project north/true north, coordinate basis, levels, grids, phases and design options."],
    ["Links and coordinates", "Verify survey, CAD, structural and MEP links; shared coordinates; insertion/origin; pinning; paths; and link status."],
    ["Architectural model", "Check walls, floors, roofs, ceilings, curtain walls, doors/windows, stairs/ramps, rooms/areas, shafts, site and constraints against the agreed LOIN."],
    ["Families and data", "Check categories, family/type naming, host behaviour, shared parameter GUIDs, type/instance logic, materials and schedule behaviour."],
    ["Views and documentation", "Check view templates, view range, scope boxes, visibility/graphics, phase filters, tags, dimensions, keynotes, details and sheet naming."],
    ["Schedules and areas", "Check room-bounding rules, unplaced/unbounded rooms, room separation lines, area schemes, schedule filters, totals, units and measurement convention."],
    ["Model health", "Review warnings, in-place families, imported CAD, duplicate types, unconnected constraints, unused content, file size and model performance."],
    ["Coordination", "Check penetrations, ceiling zones, access/maintenance clearances, façade interfaces, structure/MEP links and open coordination issues."],
    ["Issue control", "Confirm revision, suitability/status, author/checker/approver, issue purpose, PDF/DWG/IFC/NWC export setup and transmittal."],
    ["Close-out", "Archive the exact issued model, linked references, export settings, report, decision log and open-items register."],
  ];
  return {
    revit_version: version,
    project_stage: stage,
    jurisdiction: a.jurisdiction ?? "Not specified",
    deliverables: a.deliverables,
    checklist: items.map(([area, check]) => ({ area, check, status: "To be reviewed", evidence: "" })),
    limitations: ["Checklist only; no RVT file has been inspected.", "Confirm current local code and client BIM requirements.", "Model and drawing approval remains with the responsible project team."],
  };
};

H.create_revit_parameter_plan = (a) => {
  const discipline = clean(a.discipline, "discipline", 80);
  const purpose = clean(a.purpose, "purpose", 300);
  list(a.fields, "parameter names", 1, 80);
  const scope = a.parameter_scope ?? "Instance unless the use case requires Type";
  const rows = a.fields.map((f) => ({
    parameter_name: clean(String(f), "parameter name", 120),
    discipline,
    scope,
    data_type: "Confirm (text/number/integer/length/area/volume/yes-no/material/URL)",
    binding_category: "Confirm category and multi-category behaviour",
    shared_parameter_guid: "Generate once and retain permanently if cross-project exchange is required",
    required_for_schedule: "Confirm",
    ifc_mapping: "Confirm IFC entity/property mapping if required",
    validation_rule: "Define allowed values, units, null behaviour and ownership",
  }));
  return {
    purpose, discipline, parameter_register: rows,
    governance: ["Use a controlled shared-parameter file and GUID register.", "Do not change GUIDs after deployment.",
      "Test schedules, tags, filters, IFC mapping and downstream consumers.", "Avoid duplicate parameters with different names or data types."],
  };
};

H.create_bim_execution_plan_outline = (a) => ({
  project: clean(a.project_name, "project_name", 200),
  asset_type: clean(a.asset_type, "asset_type", 120),
  stage: clean(a.project_stage, "project_stage", 100),
  cde: a.cde_name ?? "To be selected",
  exchange_uses: a.exchange_uses,
  sections: [
    "Project outcomes, BIM uses and measurable information benefits",
    "Appointing party information requirements: OIR/AIR/PIR/EIR as applicable",
    "Information delivery milestones, level of information need and acceptance criteria",
    "Task teams, lead appointed party, responsibility matrix and model authorship",
    "CDE workflow, status/suitability, naming, revisions, permissions and audit",
    "Federation strategy, coordinates, units, model breakdown and discipline interfaces",
    "Software/version matrix, file formats, openBIM/IFC/BCF/IDS requirements",
    "Model production methods, QA checks, coordination rules and issue management",
    "MIDP/TIDP, information exchange, review/authorisation and transmittals",
    "Security-minded information management, access, retention and handover to operations",
    "Training, change management, lessons learned and performance KPIs",
  ],
  required_inputs: ["Jurisdiction and applicable standards/annexes", "Appointing party requirements", "Asset classification", "Project team and contracts", "CDE and software versions", "Exchange schedule", "Asset handover needs"],
  note: "Confirm applicable ISO 19650 editions and national guidance before contractual issue.",
});

H.validate_ifc_exchange_manifest = (a) => {
  const mandatory = ["file_name", "ifc_schema", "units", "coordinate_reference", "authoring_software", "intended_use"];
  const missing = mandatory.filter((k) => !String(a[k] ?? "").trim());
  const supplied = new Set(a.supplied_properties);
  const absent = [...new Set(a.required_properties)].filter((p) => !supplied.has(p)).sort();
  return {
    manifest_completeness: missing.length || absent.length ? "FAIL" : "PASS — manifest fields supplied",
    missing_manifest_fields: missing,
    required_properties_not_declared: absent,
    next_checks: ["Validate the actual IFC file against the declared schema using an official or recognised validator.",
      "Check project/site/building/storey spatial structure, GUID stability, units and coordinates.",
      "Check entity mapping, geometry, classification, property sets, quantities and object placement.",
      "Open in the receiving application and verify intended use and data retention."],
    limitations: ["This tool checks declared metadata only; no IFC file is read or validated.", "IFC schema and exchange profile must be agreed by the project information requirements."],
  };
};

H.validate_room_area_schedule = (a) => {
  list(a.rooms, "room records", 1, 2000, "Provide between 1 and 2,000 room records.");
  const tol = a.tolerance_percent ?? 1.0;
  if (tol < 0 || tol > 100) throw new ToolError("tolerance_percent must be between 0 and 100.");
  const issues = [];
  let total = 0;
  a.rooms.forEach((room, idx) => {
    const i = idx + 1;
    const r = room && typeof room === "object" ? room : {};
    if (!String(r.name ?? "").trim()) issues.push({ row: i, issue: "Missing room name" });
    if (!String(r.code ?? "").trim()) issues.push({ row: i, issue: "Missing room code/identifier" });
    const area = toNumber(r.area);
    if (Number.isNaN(area) || area < 0) issues.push({ row: i, issue: "Invalid or negative area" });
    else total += area;
  });
  let comparison = null;
  if (a.target_total_area !== undefined && a.target_total_area !== null) {
    const target = Number(a.target_total_area);
    const delta = total - target;
    const pct = target ? (Math.abs(delta) / target) * 100 : null;
    comparison = { target, calculated: round(total, 3), difference: round(delta, 3),
      difference_percent: pct !== null ? round(pct, 3) : null, within_tolerance: pct !== null ? pct <= tol : null };
  }
  return { room_count: a.rooms.length, total_area: round(total, 3), unit: "same as supplied; not inferred", issues,
    target_comparison: comparison,
    caution: "Confirm measurement convention, room-bounding rules, exclusions, unit system and source revision before relying on the total." };
};

H.validate_boq_arithmetic = (a) => {
  list(a.items, "BOQ line items", 1, 5000, "Provide between 1 and 5,000 BOQ line items.");
  const rows = [], exceptions = [];
  let total = 0;
  a.items.forEach((item, idx) => {
    const i = idx + 1;
    const it = item && typeof item === "object" ? item : {};
    const description = String(it.description ?? `Item ${i}`);
    const qty = toNumber(it.quantity), rate = toNumber(it.rate);
    if (Number.isNaN(qty) || Number.isNaN(rate) || qty < 0 || rate < 0) {
      exceptions.push({ row: i, description, error: "Missing, invalid or negative quantity/rate/amount." });
      return;
    }
    const computed = qty * rate;
    const supplied = it.amount === undefined ? computed : toNumber(it.amount);
    if (Number.isNaN(supplied)) {
      exceptions.push({ row: i, description, error: "Missing, invalid or negative quantity/rate/amount." });
      return;
    }
    const variance = supplied - computed;
    if (Math.abs(variance) > Math.max(0.01, Math.abs(computed) * 0.000001)) exceptions.push({ row: i, description, variance: round(variance, 2) });
    total += computed;
    rows.push({ row: i, description, quantity: qty, rate, recalculated_amount: round(computed, 2), supplied_amount: round(supplied, 2), variance: round(variance, 2) });
  });
  return { currency: a.currency ?? "Not specified", items: rows, recalculated_subtotal: round(total, 2), exceptions,
    limitations: ["Arithmetic check only: quantities, descriptions, measurement rules, rates, taxes, preliminaries, escalation and exclusions are not verified.",
      "Rates must be sourced and dated for the correct jurisdiction, location and tender basis."] };
};

H.create_accreditation_evidence_plan = (a) => {
  const framework = clean(a.framework, "framework", 100);
  const institution_type = clean(a.institution_type, "institution_type", 120);
  const programme = clean(a.programme, "programme", 120);
  list(a.criteria, "criteria or outcome headings", 1, 100);
  return { framework, institution_type, programme, review_period: a.review_period,
    evidence_register: a.criteria.map((c) => ({ criterion: c, evidence_required: "Map to the current official manual", owner: "Assign", period: a.review_period,
      source: "Official framework source required", file_id: "Assign", verification: "Pending", gap: "Assess" })),
    method: ["Verify framework scope, jurisdiction, programme eligibility and current edition.",
      "Map each criterion to direct evidence and source data; distinguish evidence from narrative.",
      "Assign owner, period, approval, data lineage and version.",
      "Cross-check totals and definitions against institutional source systems.",
      "Record gap, corrective action, due date and effectiveness review."],
    warning: "COA, NBA, NAAC, NIRF and QS are not interchangeable. This is an evidence-planning scaffold, not a compliance verdict." };
};

H.create_course_outcome_matrix = (a) => {
  const programme = clean(a.programme, "programme", 160);
  const course = clean(a.course_name, "course_name", 160);
  list(a.outcomes, "course outcomes", 1, 30, "Provide 1–30 course outcomes.");
  list(a.assessment_methods, "assessment methods", 1, 30, "Provide 1–30 assessment methods.");
  return { programme, course,
    outcome_matrix: a.outcomes.map((o, idx) => ({ clo: `CLO${idx + 1}`, outcome: o, assessment_method: "Select and map", evidence: "Define artefact/rubric", attainment_target: "Set and justify", review_action: "Set after results" })),
    assessment_methods_to_map: a.assessment_methods,
    quality_checks: ["Use measurable verbs and assessable performance.", "Align outcomes, learning activities and assessment (constructive alignment).",
      "Avoid treating course grades as sole evidence of programme outcomes.", "Define direct/indirect evidence, thresholds, sampling and moderation before delivery."] };
};

H.create_project_stage_gate_checklist = (a) => {
  const project_type = clean(a.project_type, "project_type", 120);
  const stage = clean(a.stage, "stage", 100);
  list(a.deliverables, "deliverables", 1, 60, "Provide 1–60 deliverables.");
  return { project_type, stage, jurisdiction: a.jurisdiction,
    gate_checks: [
      "Brief and scope are approved; assumptions and exclusions are explicit.",
      "Required surveys, title, site, utilities and authority constraints are current.",
      "Design responsibility, interfaces, appointments and review roles are confirmed.",
      "Architecture, structure, MEP, fire, accessibility, envelope and sustainability interfaces are reviewed as relevant.",
      "Cost plan, risk register, programme, procurement route and change control are updated.",
      "Drawings, models, specifications and schedules are coordinated to the required stage.",
      "Statutory submissions, approvals, consultations and conditions are tracked.",
      "Residual risks, actions, owners, due dates and acceptance evidence are recorded.",
    ],
    requested_deliverables: a.deliverables,
    decision: "Do not recommend gate approval until critical evidence and authorised sign-offs are present.",
    note: "Generic stage gate only; align to the client appointment, applicable RIBA/local stage plan and contract." };
};

H.create_project_risk_register = (a) => {
  const project = clean(a.project_name, "project_name", 200);
  list(a.risks, "risk entries", 1, 300, "Provide 1–300 risk entries.");
  const results = a.risks.map((risk, idx) => {
    const i = idx + 1;
    const r = risk && typeof risk === "object" ? risk : {};
    const p = toNumber(r.probability ?? 1), impact = toNumber(r.impact ?? 1);
    if (!Number.isInteger(p) || !Number.isInteger(impact) || p < 1 || p > 5 || impact < 1 || impact > 5)
      throw new ToolError(`Risk ${i}: probability and impact must be 1–5.`);
    const score = p * impact;
    return { id: r.id ?? `R-${String(i).padStart(3, "0")}`, risk: clean(String(r.risk ?? ""), `risk ${i}`, 500),
      probability: p, impact, score, band: score >= 15 ? "High" : score >= 6 ? "Medium" : "Low",
      owner: r.owner ?? "Assign", response: r.response ?? "Define", trigger: r.trigger ?? "Define", residual_score: "Reassess after response" };
  });
  results.sort((x, y) => y.score - x.score);
  return { project, method: "Illustrative 5x5 probability-impact matrix; calibrate thresholds to project risk appetite.", risks: results };
};

H.create_post_occupancy_survey = (a) => {
  const building_type = clean(a.building_type, "building_type", 100);
  list(a.user_groups, "user groups", 1, 100, "Provide at least one user group.");
  return { building_type, user_groups: a.user_groups, evaluation_period: a.evaluation_period,
    survey_domains: ["Thermal comfort and controllability", "Daylight, glare and electric lighting", "Indoor air quality and ventilation", "Acoustic comfort, privacy and speech", "Wayfinding, access and inclusion", "Space functionality, furniture and workflow", "Safety, security and emergency understanding", "Building services reliability and maintenance", "Outdoor space, landscape and mobility", "Overall satisfaction and priority improvements"],
    method: ["Use anonymous or pseudonymous responses; do not collect unnecessary sensitive data.", "Combine survey with walkthroughs, interviews and measured building performance where appropriate.", "Record season, occupancy, operating schedules and survey response rate.", "Separate design satisfaction from operational or maintenance failure.", "Turn findings into ranked actions with owner, cost, timing and verification."] };
};

H.create_facility_maintenance_plan = (a) => {
  const asset_type = clean(a.asset_type, "asset_type", 120);
  list(a.assets, "asset classes", 1, 300, "Provide 1–300 asset classes.");
  return { asset_type, criticality: a.criticality, operating_context: a.operating_context,
    asset_plan: a.assets.map((x) => ({ asset: x, failure_mode: "Identify", task: "Define OEM/statutory task", frequency: "Set from risk, duty and OEM advice", competence: "Assign authorised role", permit_isolation: "Assess", record: "Work order/test/certificate", spares: "Assess" })),
    framework: ["Build asset hierarchy and unique IDs.", "Use manufacturer instructions, statutory inspection regimes and risk-based criticality.", "Define reactive, preventive, condition-based and predictive maintenance boundaries.", "Plan isolation, permits, access, spares, competencies and redundancy.", "Review backlog, downtime, lifecycle cost, energy and asset condition monthly or at agreed interval."],
    warning: "Frequencies and statutory inspection duties must be confirmed for jurisdiction, asset and manufacturer." };
};

H.create_specification_outline = (a) => {
  const project_type = clean(a.project_type, "project_type", 120);
  const pkg = clean(a.package_name, "package_name", 120);
  list(a.performance_topics, "performance topics", 1, 100, "Provide at least one performance topic.");
  return { project_type, package: pkg, jurisdiction: a.jurisdiction,
    sections: ["Scope, definitions, responsibilities and interfaces", "Applicable standards and adopted editions", "Performance requirements and verification method", "Products, materials and system components", "Submittals, samples, mock-ups and approvals", "Execution, substrate, tolerances and workmanship", "Inspection, testing, hold points and acceptance criteria", "Protection, cleaning, commissioning and training", "O&M information, warranties, spares and asset data", "Sustainability, waste, take-back and end-of-life requirements"],
    topics_to_address: a.performance_topics,
    note: "Do not copy proprietary standard text. Confirm current local code, procurement rules and professional review." };
};

export const HANDLERS = H;
export { ToolError };
