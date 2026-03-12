import * as Yup from 'yup';

export const alertValidationSchema = Yup.object().shape({
  daily: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Daily alert is required')
    .min(0, 'Daily alert must be at least $0')
    .typeError('Daily alert must be a valid number'),
  
  weekly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Weekly alert is required')
    .min(0, 'Weekly alert must be at least $0')
    .typeError('Weekly alert must be a valid number')
    .test('weekly-greater-than-daily', 'Weekly alert must be greater than to daily alert', function(value) {
      const { daily } = this.parent;
      if (!value || !daily) return true;
      return Number(value) >= Number(daily);
    }),
  
  monthly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Monthly alert is required')
    .min(0, 'Monthly alert must be at least $0')
    .typeError('Monthly alert must be a valid number')
    .test('monthly-greater-than-weekly', 'Monthly alert must be greater than to weekly alert', function(value) {
      const { weekly } = this.parent;
      if (!value || !weekly) return true;
      return Number(value) >= Number(weekly);
    })
});

export const betLimitsValidationSchema = Yup.object().shape({
  daily: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Daily bet is required')
    .min(0, 'Daily bet limit must be at least $0')
    .typeError('Daily bet limit must be a valid number'),
  
  weekly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Weekly bet is required')
    .min(0, 'Weekly bet limit must be at least $0')
    .typeError('Weekly bet limit must be a valid number')
    .test('weekly-greater-than-daily', 'Weekly limit must be greater than to daily limit', function(value) {
      const { daily } = this.parent;
      if (!value || !daily) return true;
      return Number(value) >= Number(daily);
    }),
  
  monthly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Monthly bet is required')
    .min(0, 'Monthly bet limit must be at least $0')
    .typeError('Monthly bet limit must be a valid number')
    .test('monthly-greater-than-weekly', 'Monthly limit must be greater than to weekly limit', function(value) {
      const { weekly } = this.parent;
      if (!value || !weekly) return true;
      return Number(value) >= Number(weekly);
    })
});

export const entryCountValidationSchema = Yup.object().shape({
  daily: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Daily entry is required')
    .integer('Daily entry count must be a whole number')
    .min(0, 'Daily entry count must be at least 0')
    .typeError('Daily entry count must be a valid number'),
  
  weekly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Weekly entry is required')
    .integer('Weekly entry count must be a whole number')
    .min(0, 'Weekly entry count must be at least 0')
    .typeError('Weekly entry count must be a valid number')
    .test('weekly-greater-than-daily', 'Weekly count must be greater than to daily count', function(value) {
      const { daily } = this.parent;
      if (!value || !daily) return true;
      return Number(value) >= Number(daily);
    }),
  
  monthly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Monthly entry is required')
    .integer('Monthly entry count must be a whole number')
    .min(0, 'Monthly entry count must be at least 0')
    .typeError('Monthly entry count must be a valid number')
    .test('monthly-greater-than-weekly', 'Monthly count must be greater than to weekly count', function(value) {
      const { weekly } = this.parent;
      if (!value || !weekly) return true;
      return Number(value) >= Number(weekly);
    })
});

// Deposit limits validation schema
export const depositLimitsValidationSchema = Yup.object().shape({
  daily: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Daily deposit is required')
    .min(0 ,'Daily deposit limit must be at least $0')
    .typeError('Daily deposit limit must be a valid number'),
  
  weekly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Weekly deposit is required')
    .min(0, 'Weekly deposit limit must be at least $0')
    .typeError('Weekly deposit limit must be a valid number')
    .test('weekly-greater-than-daily', 'Weekly deposit limit must be greater than to daily limit', function(value) {
      const { daily } = this.parent;
      if (!value || !daily) return true;
      return Number(value) >= Number(daily);
    }),
  
  monthly: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Monthly deposit is required')
    .min(0, 'Monthly deposit limit must be at least $0')
    .typeError('Monthly deposit limit must be a valid number')
    .test('monthly-greater-than-weekly', 'Monthly deposit limit must be greater than to weekly limit', function(value) {
      const { weekly } = this.parent;
      if (!value || !weekly) return true;
      return Number(value) >= Number(weekly);
    })
});

export const timeoutValidationSchema = Yup.object().shape({
  timeout: Yup.number()
    .transform((value, originalValue) => {
      return originalValue === '' ? undefined : value;
    })
    .required('Timeout duration is required')
    .integer('Timeout must be a whole number')
    .min(1, 'Timeout must be at least 1 day')
    .max(30, 'Timeout cannot exceed 30 days')
    .typeError('Timeout must be a valid number')
});

export const selfExclusionValidationSchema = Yup.object().shape({
  exclusionPeriod: Yup.string()
    .required('Please select an exclusion period')
    .oneOf(['LIFETIME','1M', '2M', '3M', '6M' ], 'Invalid exclusion period')
});