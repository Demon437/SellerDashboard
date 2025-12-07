export const ReviewSchema = {
  "name": "Review",
  "type": "object",
  "properties": {
    "buyer_name": {
      "type": "string"
    },
    "buyer_email": {
      "type": "string"
    },
    "rating": {
      "type": "number",
      "minimum": 1,
      "maximum": 5
    },
    "message": {
      "type": "string"
    },
    "seller_reply": {
      "type": "string"
    },
    "seller_id": {
      "type": "string"
    }
  },
  "required": [
    "buyer_name",
    "rating"
  ]
}