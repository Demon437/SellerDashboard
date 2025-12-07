export const AlertSchema = {
  "name": "Alert",
  "type": "object",
  "properties": {
    "title": {
      "type": "string"
    },
    "message": {
      "type": "string"
    },
    "type": {
      "type": "string",
      "enum": [
        "lead",
        "bid",
        "system",
        "plan"
      ],
      "default": "system"
    },
    "is_read": {
      "type": "boolean",
      "default": false
    },
    "seller_id": {
      "type": "string"
    }
  },
  "required": [
    "title",
    "message"
  ]
}