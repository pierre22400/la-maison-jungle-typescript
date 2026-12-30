import type { PaymentData, PaymentResult } from "../types";

/**
 * Contrat temporaire du hook de gestion des transactions.
 */
export function usePayment(): {
  isProcessing: boolean;
  error: string | null;
  success: boolean;
  transactionResult: PaymentResult | null;
  processPayment: (data: PaymentData) => Promise<PaymentResult>;
  resetPayment: () => void;
};
