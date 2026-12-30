import type { PaymentFormData, PaymentField, PaymentErrors } from "../types";

/**
 * Contrat temporaire du hook de gestion
 * du formulaire de paiement.
 */
export function usePaymentForm(): {
  formData: PaymentFormData;
  errors: PaymentErrors;
  updateField: (name: PaymentField, value: string) => void;
  validateField: (name: PaymentField, value: string) => string | null;
  validateForm: () => boolean;
  formatCardNumber: (value: string) => string;
  formatExpiryDate: (value: string) => string;
  resetForm: () => void;
};
