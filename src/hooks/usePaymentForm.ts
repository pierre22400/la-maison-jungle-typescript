import { useState } from "react";
import type { PaymentErrors, PaymentField, PaymentFormData } from "../types";

/**
 * LA MAISON JUNGLE
 *
 * Gestion des champs, du formatage et des erreurs du paiement simulé.
 */

interface UsePaymentFormReturn {
  formData: PaymentFormData;
  errors: PaymentErrors;
  updateField: (name: PaymentField, value: string) => void;
  validateField: (name: PaymentField, value: string) => string | null;
  validateForm: () => boolean;
  formatCardNumber: (value: string) => string;
  formatExpiryDate: (value: string) => string;
  resetForm: () => void;
}

const initialFormData: PaymentFormData = {
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  cardholderName: "",
};

/** Restreint les clés de l'objet aux champs prévus par le formulaire. */
function isPaymentField(name: string): name is PaymentField {
  return Object.hasOwn(initialFormData, name);
}

/** Fournit les valeurs du formulaire et les fonctions de saisie et de validation. */
export const usePaymentForm = (): UsePaymentFormReturn => {
  const [formData, setFormData] = useState<PaymentFormData>(initialFormData);
  const [errors, setErrors] = useState<PaymentErrors>({});

  /** Actualise un champ et efface son éventuel message d'erreur. */
  const updateField = (name: PaymentField, value: string): void => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  /** Renvoie le premier message applicable au champ ou null si la saisie est valide. */
  const validateField = (name: PaymentField, value: string): string | null => {
    switch (name) {
      case "cardNumber": {
        const cleanCardNumber = value.replace(/\s/g, "");
        if (!cleanCardNumber.match(/^\d{13,19}$/)) {
          return "Numéro de carte invalide";
        }
        break;
      }

      case "expiryDate": {
        if (!value.match(/^\d{2}\/\d{2}$/)) {
          return "Format de date invalide (MM/AA)";
        }
        // Validation de la date d'expiration
        const [month, year] = value.split("/");
        const currentDate = new Date();
        const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
        if (expiryDate < currentDate) {
          return "Carte expirée";
        }
        break;
      }

      case "cvv":
        if (!value.match(/^\d{3,4}$/)) {
          return "Code de sécurité invalide";
        }
        break;

      case "cardholderName":
        if (!value.trim()) {
          return "Nom du titulaire requis";
        }
        if (value.trim().length < 2) {
          return "Nom trop court";
        }
        break;

      default:
        return null;
    }
    return null;
  };

  /** Valide tous les champs et publie les erreurs en une seule mise à jour. */
  const validateForm = (): boolean => {
    const newErrors: PaymentErrors = {};
    let isValid = true;

    Object.keys(formData).filter(isPaymentField).forEach((fieldName) => {
      const error = validateField(fieldName, formData[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  /** Regroupe les chiffres de la carte par blocs de quatre. */
  const formatCardNumber = (value: string): string => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts: string[] = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  /** Insère le séparateur entre le mois et l'année. */
  const formatExpiryDate = (value: string): string => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  /** Efface les valeurs et les erreurs du formulaire. */
  const resetForm = (): void => {
    setFormData(initialFormData);
    setErrors({});
  };

  return {
    formData,
    errors,
    updateField,
    validateField,
    validateForm,
    formatCardNumber,
    formatExpiryDate,
    resetForm,
  };
};
