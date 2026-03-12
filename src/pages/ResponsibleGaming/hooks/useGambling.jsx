
import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resposibleGambling, updateGamblingData } from "../../../redux/thunk/responsibleGambling.thunk";
import toast from "react-hot-toast";
import {
  alertValidationSchema,
  betLimitsValidationSchema,
  entryCountValidationSchema,
  depositLimitsValidationSchema,
  timeoutValidationSchema,
  selfExclusionValidationSchema
} from "../common/GamingValidations";

const useGambling = () => {
  const dispatch = useDispatch();
  const { responsibleGambling } = useSelector((state) => state.respGambling);
  
  const [expandedSections, setExpandedSections] = useState({
    general: true,
    balance: false,
    alerts: false,
    limits: false,
    timeout: false,
    selfExclusion: false,
    additionalInfo: false,
  });
  
  const [alerts, setAlerts] = useState({
    daily: "",
    weekly: "",
    monthly: "",
  });
  
  const [originalAlerts, setOriginalAlerts] = useState({
    daily: "",
    weekly: "",
    monthly: "",
  });
  
  const [alertErrors, setAlertErrors] = useState({});
  const [isAlertLoading, setIsAlertLoading] = useState(false);
  const [limitsTab, setLimitsTab] = useState("entryAmount");
  
  const [limits, setLimits] = useState({
    entryAmount: {
      daily: "",
      weekly: "",
      monthly: "",
    },
    numberOfEntries: {
      daily: "",
      weekly: "",
      monthly: "",
    },
    depositLimits: {
      daily: "",
      weekly: "",
      monthly: "",
    },
  });

  const [originalLimits, setOriginalLimits] = useState({
    entryAmount: {
      daily: "",
      weekly: "",
      monthly: "",
    },
    numberOfEntries: {
      daily: "",
      weekly: "",
      monthly: "",
    },
    depositLimits: {
      daily: "",
      weekly: "",
      monthly: "",
    },
  });

  const [limitErrors, setLimitErrors] = useState({});
  const [isBetLimitLoading, setIsBetLimitLoading] = useState(false);
  const [isEntryLimitLoading, setIsEntryLimitLoading] = useState(false);
  const [isDepositLimitLoading, setIsDepositLimitLoading] = useState(false);
  
  const [timeout, setTimeout] = useState("");
  const [originalTimeout, setOriginalTimeout] = useState("");
  const [timeoutError, setTimeoutError] = useState("");
  const [isTimeoutLoading, setIsTimeoutLoading] = useState(false);
  
  const [exclusionPeriod, setExclusionPeriod] = useState("");
  const [originalExclusionPeriod, setOriginalExclusionPeriod] = useState("");
  const [exclusionError, setExclusionError] = useState("");
  const [isExclusionLoading, setIsExclusionLoading] = useState(false);

  useEffect(() => {
    if (responsibleGambling?.limits) {
      const data = responsibleGambling.limits;
      
      const alertData = {
        daily: data.daily_entries_alert_limit || "",
        weekly: data.weekly_entries_alert_limit || "",
        monthly: data.monthly_entries_alert_limit || "",
      };
      setAlerts(alertData);
      setOriginalAlerts(alertData);
      
      const limitsData = {
        entryAmount: {
          daily: data.daily_bet_limit || "",
          weekly: data.weekly_bet_limit || "",
          monthly: data.monthly_bet_limit || "",
        },
        numberOfEntries: {
          daily: data.daily_entries_limit || "",
          weekly: data.weekly_entries_limit || "",
          monthly: data.monthly_entries_limit || "",
        },
        depositLimits: {
          daily: data.daily_deposit_limit || "",
          weekly: data.weekly_deposit_limit || "",
          monthly: data.monthly_deposit_limit || "",
        },
      };
      setLimits(limitsData);
      setOriginalLimits(limitsData);
      
      if (data.timeout_limit?.duration) {
        setTimeout(data.timeout_limit.duration);
        setOriginalTimeout(data.timeout_limit.duration);
      }
      
      if (data.self_exclusion?.duration) {
        setExclusionPeriod(data.self_exclusion.duration);
        setOriginalExclusionPeriod(data.self_exclusion.duration);
      }
    }
  }, [responsibleGambling]);

  useEffect(() => {
    dispatch(resposibleGambling());
  }, [dispatch]);

  const toggleSection = useCallback((section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }, []);

  const handleAlertChange = useCallback((type, value) => {
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) {
      return;
    }

    setAlerts((prev) => ({
      ...prev,
      [type]: value,
    }));
    setAlertErrors((prev) => ({
      ...prev,
      [type]: undefined,
    }));
  }, []);

  const handleLimitChange = useCallback((category, type, value) => {
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) {
      return;
    }

    setLimits((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: value,
      },
    }));

    setLimitErrors((prev) => ({
      ...prev,
      [`${category}.${type}`]: undefined,
    }));
  }, []);

  // Check if alerts have changed
  const hasAlertsChanged = useCallback(() => {
    return alerts.daily !== originalAlerts.daily ||
           alerts.weekly !== originalAlerts.weekly ||
           alerts.monthly !== originalAlerts.monthly;
  }, [alerts, originalAlerts]);

  // Check if entry amount limits have changed
  const hasEntryAmountChanged = useCallback(() => {
    return limits.entryAmount.daily !== originalLimits.entryAmount.daily ||
           limits.entryAmount.weekly !== originalLimits.entryAmount.weekly ||
           limits.entryAmount.monthly !== originalLimits.entryAmount.monthly;
  }, [limits.entryAmount, originalLimits.entryAmount]);

  // Check if number of entries limits have changed
  const hasNumberOfEntriesChanged = useCallback(() => {
    return limits.numberOfEntries.daily !== originalLimits.numberOfEntries.daily ||
           limits.numberOfEntries.weekly !== originalLimits.numberOfEntries.weekly ||
           limits.numberOfEntries.monthly !== originalLimits.numberOfEntries.monthly;
  }, [limits.numberOfEntries, originalLimits.numberOfEntries]);

  // Check if deposit limits have changed
  const hasDepositLimitsChanged = useCallback(() => {
    return limits.depositLimits.daily !== originalLimits.depositLimits.daily ||
           limits.depositLimits.weekly !== originalLimits.depositLimits.weekly ||
           limits.depositLimits.monthly !== originalLimits.depositLimits.monthly;
  }, [limits.depositLimits, originalLimits.depositLimits]);

  const hasTimeoutChanged = useCallback(() => {
    return timeout !== originalTimeout;
  }, [timeout, originalTimeout]);

  const hasExclusionChanged = useCallback(() => {
    return exclusionPeriod !== originalExclusionPeriod;
  }, [exclusionPeriod, originalExclusionPeriod]);

  const callUpdateAPI = async (payload, setLoading) => {
    try {
      setLoading(true);
      await dispatch(updateGamblingData(payload)).unwrap();
      toast.success("Settings saved successfully!");
      dispatch(resposibleGambling());
      return { success: true };
    } catch (error) {
    console.log(error)
    } finally {
      setLoading(false);
    }
  };

  const saveAlerts = useCallback(async () => {
    try {
      await alertValidationSchema.validate(alerts, { abortEarly: false });
      setAlertErrors({});
      const hasValues = alerts.daily || alerts.weekly || alerts.monthly;
      if (!hasValues) {
        setAlertErrors({
          daily: "Please enter at least one alert value",
        });
        return;
      }
      const payload = {
        type: "alert",
        data: {
          daily_entries_alert_limit: alerts.daily || "0",
          weekly_entries_alert_limit: alerts.weekly || "0",
          monthly_entries_alert_limit: alerts.monthly || "0",
        },
      };
      const result = await callUpdateAPI(payload, setIsAlertLoading);
      
      if (!result.success) {
        toast.error(result.error);
      }
    } catch (error) {
      if (error.inner) {
        const errors = {};
        error.inner.forEach((err) => {
          errors[err.path] = err.message;
        });
        setAlertErrors(errors);
      }
    }
  }, [alerts, dispatch]);

  const saveBetLimits = useCallback(async () => {
    try {
      await betLimitsValidationSchema.validate(limits.entryAmount, { abortEarly: false });
      setLimitErrors({});
      const hasValues = limits.entryAmount.daily || limits.entryAmount.weekly || limits.entryAmount.monthly;
      if (!hasValues) {
        setLimitErrors({
          "entryAmount.daily": "Please enter at least one bet limit value",
        });
        return;
      }

      const payload = {
        type: "bet",
        data: {
          daily_bet_limit: limits.entryAmount.daily || "0",
          weekly_bet_limit: limits.entryAmount.weekly || "0",
          monthly_bet_limit: limits.entryAmount.monthly || "0",
        },
      };
      const result = await callUpdateAPI(payload, setIsBetLimitLoading);
      
      if (!result.success) {
        toast.error(result.error);
      }
    } catch (error) {
      if (error.inner) {
        const errors = {};
        error.inner.forEach((err) => {
          errors[`entryAmount.${err.path}`] = err.message;
        });
        setLimitErrors(errors);
      }
    }
  }, [limits.entryAmount, dispatch]);

  const saveEntryLimits = useCallback(async () => {
    try {
      await entryCountValidationSchema.validate(limits.numberOfEntries, { abortEarly: false });
      setLimitErrors({});

      const hasValues = limits.numberOfEntries.daily || limits.numberOfEntries.weekly || limits.numberOfEntries.monthly;
      if (!hasValues) {
        setLimitErrors({
          "numberOfEntries.daily": "Please enter at least one entry limit value",
        });
        return;
      }
      const payload = {
        type: "entries",
        data: {
          daily_entries_limit: limits.numberOfEntries.daily || "0",
          weekly_entries_limit: limits.numberOfEntries.weekly || "0",
          monthly_entries_limit: limits.numberOfEntries.monthly || "0",
        },
      };
      const result = await callUpdateAPI(payload, setIsEntryLimitLoading);
      
      if (!result.success) {
        toast.error(result.error);
      }
    } catch (error) {
      if (error.inner) {
        const errors = {};
        error.inner.forEach((err) => {
          errors[`numberOfEntries.${err.path}`] = err.message;
        });
        setLimitErrors(errors);
      }
    }
  }, [limits.numberOfEntries, dispatch]);

  const saveDepositLimits = useCallback(async () => {
    try {
      await depositLimitsValidationSchema.validate(limits.depositLimits, { abortEarly: false });
      setLimitErrors({});

      const hasValues = limits.depositLimits.daily || limits.depositLimits.weekly || limits.depositLimits.monthly;
      if (!hasValues) {
        setLimitErrors({
          "depositLimits.daily": "Please enter at least one deposit limit value",
        });
        return;
      }

      const payload = {
        type: "deposit",
        data: {
          daily_deposit_limit: limits.depositLimits.daily || "0",
          weekly_deposit_limit: limits.depositLimits.weekly || "0",
          monthly_deposit_limit: limits.depositLimits.monthly || "0",
        },
      };
      const result = await callUpdateAPI(payload, setIsDepositLimitLoading);
      
      if (!result.success) {
        toast.error(result.error);
      }
    } catch (error) {
      if (error.inner) {
        const errors = {};
        error.inner.forEach((err) => {
          errors[`depositLimits.${err.path}`] = err.message;
        });
        setLimitErrors(errors);
      }
    }
  }, [limits.depositLimits, dispatch]);

  const saveTimeout = useCallback(async () => {
    try {
      await timeoutValidationSchema.validate({ timeout }, { abortEarly: false });
      setTimeoutError("");
      const payload = {
        type: "timeout",
        data: {
          duration: timeout,
        },
      };

      const result = await callUpdateAPI(payload, setIsTimeoutLoading);
      
      if (!result.success) {
        setTimeoutError(result.error);
        toast.error(result.error);
      }
    } catch (error) {
      if (error.inner) {
        setTimeoutError(error.inner[0].message);
      }
    }
  }, [timeout, dispatch]);

  const saveSelfExclusion = useCallback(async () => {
    try {
      await selfExclusionValidationSchema.validate({ exclusionPeriod }, { abortEarly: false });
      setExclusionError("");
      const payload = {
        type: "self_exclusion",
        data: {
          duration: exclusionPeriod,
        },
      };
      const result = await callUpdateAPI(payload, setIsExclusionLoading);
      
      if (!result.success) {
        setExclusionError(result.error);
        toast.error(result.error);
      }
    } catch (error) {
      if (error.inner) {
        setExclusionError(error.inner[0].message);
      }
    }
  }, [exclusionPeriod, dispatch]);
   const alertsChanged = hasAlertsChanged();
  const entryAmountChanged = hasEntryAmountChanged();
  const numberOfEntriesChanged = hasNumberOfEntriesChanged();
  const depositLimitsChanged = hasDepositLimitsChanged();
  const timeoutChanged = hasTimeoutChanged();
  const exclusionChanged = hasExclusionChanged();

  return {
    expandedSections,
    alerts,
    alertErrors,
    limitsTab,
    limits,
    limitErrors,
    timeout,
    timeoutError,
    exclusionPeriod,
    exclusionError,
    gamblingData: responsibleGambling?.limits,
    isAlertLoading,
    isBetLimitLoading,
    isEntryLimitLoading,
    isDepositLimitLoading,
    isTimeoutLoading,
    isExclusionLoading,
    hasAlertsChanged: alertsChanged,
    hasEntryAmountChanged: entryAmountChanged,
    hasNumberOfEntriesChanged: numberOfEntriesChanged,
    hasDepositLimitsChanged: depositLimitsChanged,
    hasTimeoutChanged: timeoutChanged,
    hasExclusionChanged: exclusionChanged,
    setTimeout,
    setExclusionPeriod,
    setLimitsTab,
    toggleSection,
    handleAlertChange,
    handleLimitChange,
    saveAlerts,
    saveBetLimits,
    saveEntryLimits,
    saveDepositLimits,
    saveTimeout,
    saveSelfExclusion,
  };
};

export default useGambling;