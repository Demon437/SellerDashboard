export const SellerProfileSchema = {
  "name": "SellerProfile",
  "type": "object",
  "properties": {
    "business_name": {
      "type": "string"
    },
    "owner_name": {
      "type": "string"
    },
    "email": {
      "type": "string"
    },
    "phone": {
      "type": "string"
    },
    "business_category": {
      "type": "string"
    },
    "gst_number": {
      "type": "string"
    },
    "address": {
      "type": "string"
    },
    "city": {
      "type": "string"
    },
    "state": {
      "type": "string"
    },
    "pincode": {
      "type": "string"
    },
    "logo_url": {
      "type": "string"
    },
    "notification_settings": {
      "type": "object",
      "properties": {
        "email_notifications": {
          "type": "boolean",
          "default": true
        },
        "sms_notifications": {
          "type": "boolean",
          "default": true
        },
        "push_notifications": {
          "type": "boolean",
          "default": true
        }
      }
    },
    "user_id": {
      "type": "string"
    }
  },
  "required": [
    "business_name"
  ]
}