// Tool definitions (names, titles, descriptions, input/output schemas, annotations).
export const TOOLS = [
 {
  "annotations": {
   "title": "Show Academy capabilities",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Return the Academy scope, tool list and live-integration boundaries.",
  "inputSchema": {
   "properties": {},
   "type": "object"
  },
  "name": "academy_capabilities",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Show Academy capabilities"
 },
 {
  "annotations": {
   "title": "Create Revit Architecture QA checklist",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a Revit Architecture review checklist for a declared release and stage.\n\nThis creates a review plan; it does not open or inspect an RVT file.\n",
  "inputSchema": {
   "properties": {
    "revit_version": {
     "type": "string"
    },
    "project_stage": {
     "type": "string"
    },
    "deliverables": {
     "items": {
      "type": "string"
     },
     "type": "array"
    },
    "jurisdiction": {
     "default": "Not specified",
     "type": "string"
    }
   },
   "required": [
    "revit_version",
    "project_stage",
    "deliverables"
   ],
   "type": "object"
  },
  "name": "create_revit_architecture_qa_checklist",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create Revit Architecture QA checklist"
 },
 {
  "annotations": {
   "title": "Create Revit parameter plan",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Build a governed Revit parameter plan and shared-parameter register.",
  "inputSchema": {
   "properties": {
    "discipline": {
     "type": "string"
    },
    "purpose": {
     "type": "string"
    },
    "fields": {
     "items": {
      "type": "string"
     },
     "type": "array"
    },
    "parameter_scope": {
     "default": "Instance unless the use case requires Type",
     "type": "string"
    }
   },
   "required": [
    "discipline",
    "purpose",
    "fields"
   ],
   "type": "object"
  },
  "name": "create_revit_parameter_plan",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create Revit parameter plan"
 },
 {
  "annotations": {
   "title": "Create BIM execution plan outline",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a project-specific BIM execution plan outline.",
  "inputSchema": {
   "properties": {
    "project_name": {
     "type": "string"
    },
    "asset_type": {
     "type": "string"
    },
    "project_stage": {
     "type": "string"
    },
    "exchange_uses": {
     "items": {
      "type": "string"
     },
     "type": "array"
    },
    "cde_name": {
     "default": "To be selected",
     "type": "string"
    }
   },
   "required": [
    "project_name",
    "asset_type",
    "project_stage",
    "exchange_uses"
   ],
   "type": "object"
  },
  "name": "create_bim_execution_plan_outline",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create BIM execution plan outline"
 },
 {
  "annotations": {
   "title": "Check IFC exchange manifest",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Check a declared IFC exchange manifest for basic completeness; does not parse IFC bytes.",
  "inputSchema": {
   "properties": {
    "file_name": {
     "type": "string"
    },
    "ifc_schema": {
     "type": "string"
    },
    "units": {
     "type": "string"
    },
    "coordinate_reference": {
     "type": "string"
    },
    "authoring_software": {
     "type": "string"
    },
    "intended_use": {
     "type": "string"
    },
    "required_properties": {
     "items": {
      "type": "string"
     },
     "type": "array"
    },
    "supplied_properties": {
     "items": {
      "type": "string"
     },
     "type": "array"
    }
   },
   "required": [
    "file_name",
    "ifc_schema",
    "units",
    "coordinate_reference",
    "authoring_software",
    "intended_use",
    "required_properties",
    "supplied_properties"
   ],
   "type": "object"
  },
  "name": "validate_ifc_exchange_manifest",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Check IFC exchange manifest"
 },
 {
  "annotations": {
   "title": "Validate room area schedule",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Check a user-supplied room list for missing identifiers/areas and reconcile total area.",
  "inputSchema": {
   "properties": {
    "rooms": {
     "items": {
      "additionalProperties": true,
      "type": "object"
     },
     "type": "array"
    },
    "target_total_area": {
     "anyOf": [
      {
       "type": "number"
      },
      {
       "type": "null"
      }
     ],
     "default": null
    },
    "tolerance_percent": {
     "default": 1,
     "type": "number"
    }
   },
   "required": [
    "rooms"
   ],
   "type": "object"
  },
  "name": "validate_room_area_schedule",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Validate room area schedule"
 },
 {
  "annotations": {
   "title": "Check BOQ arithmetic",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Recalculate line-item quantity x rate arithmetic from supplied BOQ figures.",
  "inputSchema": {
   "properties": {
    "items": {
     "items": {
      "additionalProperties": true,
      "type": "object"
     },
     "type": "array"
    },
    "currency": {
     "default": "Not specified",
     "type": "string"
    }
   },
   "required": [
    "items"
   ],
   "type": "object"
  },
  "name": "validate_boq_arithmetic",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Check BOQ arithmetic"
 },
 {
  "annotations": {
   "title": "Create accreditation evidence plan",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a framework-specific accreditation evidence plan without assuming equivalence.",
  "inputSchema": {
   "properties": {
    "framework": {
     "type": "string"
    },
    "institution_type": {
     "type": "string"
    },
    "programme": {
     "type": "string"
    },
    "review_period": {
     "type": "string"
    },
    "criteria": {
     "items": {
      "type": "string"
     },
     "type": "array"
    }
   },
   "required": [
    "framework",
    "institution_type",
    "programme",
    "review_period",
    "criteria"
   ],
   "type": "object"
  },
  "name": "create_accreditation_evidence_plan",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create accreditation evidence plan"
 },
 {
  "annotations": {
   "title": "Create course outcome matrix",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create an OBE course-outcome and assessment alignment matrix.",
  "inputSchema": {
   "properties": {
    "programme": {
     "type": "string"
    },
    "course_name": {
     "type": "string"
    },
    "outcomes": {
     "items": {
      "type": "string"
     },
     "type": "array"
    },
    "assessment_methods": {
     "items": {
      "type": "string"
     },
     "type": "array"
    }
   },
   "required": [
    "programme",
    "course_name",
    "outcomes",
    "assessment_methods"
   ],
   "type": "object"
  },
  "name": "create_course_outcome_matrix",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create course outcome matrix"
 },
 {
  "annotations": {
   "title": "Create project stage-gate checklist",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a project stage-gate review checklist using a jurisdiction-aware, generic stage model.",
  "inputSchema": {
   "properties": {
    "project_type": {
     "type": "string"
    },
    "stage": {
     "type": "string"
    },
    "jurisdiction": {
     "type": "string"
    },
    "deliverables": {
     "items": {
      "type": "string"
     },
     "type": "array"
    }
   },
   "required": [
    "project_type",
    "stage",
    "jurisdiction",
    "deliverables"
   ],
   "type": "object"
  },
  "name": "create_project_stage_gate_checklist",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create project stage-gate checklist"
 },
 {
  "annotations": {
   "title": "Create project risk register",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Normalise a project risk list with a simple probability x impact score.",
  "inputSchema": {
   "properties": {
    "project_name": {
     "type": "string"
    },
    "risks": {
     "items": {
      "additionalProperties": true,
      "type": "object"
     },
     "type": "array"
    }
   },
   "required": [
    "project_name",
    "risks"
   ],
   "type": "object"
  },
  "name": "create_project_risk_register",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create project risk register"
 },
 {
  "annotations": {
   "title": "Create post-occupancy survey",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a non-identifying post-occupancy evaluation questionnaire outline.",
  "inputSchema": {
   "properties": {
    "building_type": {
     "type": "string"
    },
    "user_groups": {
     "items": {
      "type": "string"
     },
     "type": "array"
    },
    "evaluation_period": {
     "type": "string"
    }
   },
   "required": [
    "building_type",
    "user_groups",
    "evaluation_period"
   ],
   "type": "object"
  },
  "name": "create_post_occupancy_survey",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create post-occupancy survey"
 },
 {
  "annotations": {
   "title": "Create facilities maintenance plan",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a preventive/predictive maintenance planning scaffold for building assets.",
  "inputSchema": {
   "properties": {
    "asset_type": {
     "type": "string"
    },
    "criticality": {
     "type": "string"
    },
    "operating_context": {
     "type": "string"
    },
    "assets": {
     "items": {
      "type": "string"
     },
     "type": "array"
    }
   },
   "required": [
    "asset_type",
    "criticality",
    "operating_context",
    "assets"
   ],
   "type": "object"
  },
  "name": "create_facility_maintenance_plan",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create facilities maintenance plan"
 },
 {
  "annotations": {
   "title": "Create technical specification outline",
   "destructiveHint": false,
   "idempotentHint": true,
   "openWorldHint": false,
   "readOnlyHint": true
  },
  "description": "Create a performance-specification section outline for a package.",
  "inputSchema": {
   "properties": {
    "project_type": {
     "type": "string"
    },
    "package_name": {
     "type": "string"
    },
    "jurisdiction": {
     "type": "string"
    },
    "performance_topics": {
     "items": {
      "type": "string"
     },
     "type": "array"
    }
   },
   "required": [
    "project_type",
    "package_name",
    "jurisdiction",
    "performance_topics"
   ],
   "type": "object"
  },
  "name": "create_specification_outline",
  "outputSchema": {
   "type": "object",
   "additionalProperties": true
  },
  "title": "Create technical specification outline"
 }
];
