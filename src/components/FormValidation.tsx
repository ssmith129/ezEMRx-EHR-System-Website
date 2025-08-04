import { useState, useEffect } from 'react';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

export interface ValidationSchema {
  [field: string]: ValidationRule;
}

export const useFormValidation = (schema: ValidationSchema, initialValues: any = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const validateField = (name: string, value: any): string | null => {
    const rule = schema[name];
    if (!rule) return null;

    if (rule.required && (!value || value.toString().trim() === '')) {
      return `${name} is required`;
    }

    if (rule.minLength && value && value.toString().length < rule.minLength) {
      return `${name} must be at least ${rule.minLength} characters`;
    }

    if (rule.maxLength && value && value.toString().length > rule.maxLength) {
      return `${name} must be no more than ${rule.maxLength} characters`;
    }

    if (rule.pattern && value && !rule.pattern.test(value.toString())) {
      return `${name} format is invalid`;
    }

    if (rule.custom && value) {
      return rule.custom(value);
    }

    return null;
  };

  const validateAll = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    Object.keys(schema).forEach(field => {
      const error = validateField(field, values[field]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const setValue = (name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error || '' }));
    }
  };

  const setFieldTouched = (name: string, isTouched: boolean = true) => {
    setTouched(prev => ({ ...prev, [name]: isTouched }));
    
    if (isTouched) {
      const error = validateField(name, values[name]);
      setErrors(prev => ({ ...prev, [name]: error || '' }));
    }
  };

  const resetForm = (newValues = initialValues) => {
    setValues(newValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    setValue,
    setFieldTouched,
    validateAll,
    resetForm,
    isValid: Object.keys(errors).length === 0
  };
};

// Common validation patterns
export const ValidationPatterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\(\d{3}\) \d{3}-\d{4}$/,
  mrn: /^[A-Z]{3}-\d{6}$/,
  name: /^[a-zA-Z\s'-]{2,50}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
};

// Pre-built validation schemas
export const ValidationSchemas = {
  login: {
    email: {
      required: true,
      pattern: ValidationPatterns.email
    },
    password: {
      required: true,
      minLength: 8
    }
  },
  
  patientInfo: {
    firstName: {
      required: true,
      pattern: ValidationPatterns.name
    },
    lastName: {
      required: true,
      pattern: ValidationPatterns.name
    },
    email: {
      pattern: ValidationPatterns.email
    },
    phone: {
      pattern: ValidationPatterns.phone
    },
    mrn: {
      required: true,
      pattern: ValidationPatterns.mrn
    }
  },

  referral: {
    reason: {
      required: true,
      minLength: 10,
      maxLength: 500
    },
    priority: {
      required: true
    },
    provider: {
      required: true
    }
  }
};