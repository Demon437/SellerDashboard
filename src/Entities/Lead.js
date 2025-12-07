export const LeadSchema = {
  "name": "Lead",
  "type": "object",
  "properties": {
    "product_requirement": {
      "type": "string",
      "description": "Product or service needed"
    },
    "category": {
      "type": "string",
      "enum": [
        "Electronics",
        "Machinery",
        "Textile",
        "FMCG",
        "Hardware",
        "Chemicals",
        "Agriculture",
        "Packaging",
        "Furniture",
        "Medical Equipment"
      ],
      "description": "Product category"
    },
    "quantity": {
      "type": "string",
      "description": "Required quantity"
    },
    "budget_min": {
      "type": "number",
      "description": "Minimum budget"
    },
    "budget_max": {
      "type": "number",
      "description": "Maximum budget"
    },
    "delivery_location": {
      "type": "string",
      "description": "Delivery city/address"
    },
    "buyer_name": {
      "type": "string",
      "description": "Buyer name"
    },
    "buyer_phone": {
      "type": "string",
      "description": "Contact phone"
    },
    "buyer_email": {
      "type": "string",
      "description": "Contact email"
    },
    "additional_details": {
      "type": "string",
      "description": "Additional requirements"
    },
    "status": {
      "type": "string",
      "enum": [
        "open",
        "in_progress",
        "closed"
      ],
      "default": "open",
      "description": "Lead status"
    }
  },
  "required": [
    "product_requirement",
    "category",
    "quantity",
    "delivery_location",
    "buyer_name",
    "buyer_phone"
  ]
};