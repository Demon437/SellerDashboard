export const SellerSchema = {
  "name": "Seller",
  "type": "object",
  "properties": {
    "business_name": {
      "type": "string",
      "description": "Business/Company name"
    },
    "owner_name": {
      "type": "string",
      "description": "Owner/Contact person name"
    },
    "phone": {
      "type": "string",
      "description": "Contact phone number"
    },
    "email": {
      "type": "string",
      "description": "Business email"
    },
    "business_category": {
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
      "description": "Primary business category"
    },
    "gst_number": {
      "type": "string",
      "description": "GST registration number (optional)"
    },
    "business_address": {
      "type": "string",
      "description": "Complete business address"
    },
    "city": {
      "type": "string",
      "description": "City"
    },
    "state": {
      "type": "string",
      "description": "State"
    },
    "pincode": {
      "type": "string",
      "description": "PIN code"
    },
    "is_verified": {
      "type": "boolean",
      "default": false,
      "description": "Verification status"
    },
    "logo_url": {
      "type": "string",
      "description": "Business logo URL"
    },
    "bankAccountName": {
      "type": "string",
      "description": "Bank account holder name"
    },
    "bankAccountNumber": {
      "type": "string",
      "description": "Bank account number"
    },
    "ifscCode": {
      "type": "string",
      "description": "IFSC code"
    },
    "yearOfEstablishment": {
      "type": "number",
      "description": "Year when business was established"
    }
  },
  "required": [
    "business_name",
    "owner_name",
    "phone",
    "email",
    "business_category",
    "business_address",
    "city",
    "bankAccountName",
    "bankAccountNumber",
    "ifscCode"
  ]
};