import { useState } from "react";
import { PaymentService } from "../services/paymentService";
import type { PaymentData, PaymentResult } from "../types";

/**
 * LA MAISON JUNGLE
 *
 * Partage avec le formulaire la progression et le résultat du paiement simulé.
 */

interface UsePaymentReturn {
  isProcessing: boolean;
  error: string | null;
  success: boolean;
  transactionResult: PaymentResult | null;
  processPayment: (data: PaymentData) => Promise<PaymentResult>;
  resetPayment: () => void;
}

/** Pilote les transactions et réinitialise leur état à la demande du formulaire. */
export const usePayment = (): UsePaymentReturn => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [transactionResult, setTransactionResult] =
    useState<PaymentResult | null>(null);

  /** Conserve le reçu ou signale le refus au formulaire. */
  const processPayment = async (
    paymentData: PaymentData,
  ): Promise<PaymentResult> => {
    setIsProcessing(true);
    setError(null);
    setSuccess(false);
    setTransactionResult(null);

    try {
      const result = await PaymentService.processPayment(paymentData);
      setSuccess(true);
      setTransactionResult(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de paiement");
      throw err;
    } finally {
      setIsProcessing(false);
    }
  };

  /** Rétablit les valeurs initiales avant une nouvelle transaction. */
  const resetPayment = (): void => {
    setError(null);
    setSuccess(false);
    setTransactionResult(null);
  };

  return {
    isProcessing,
    error,
    success,
    transactionResult,
    processPayment,
    resetPayment,
  };
};
