import React from "react";
import useGambling from "./hooks/useGambling";
import GamingPage from "./common/GamingPage";

export default function ResponsibleGaming() {
  const {
    alerts,
    exclusionPeriod,
    expandedSections,
    handleAlertChange,
    handleLimitChange,
    limits,
    limitsTab,
    setExclusionPeriod,
    setLimitsTab,
    setTimeout,
    timeout,
    toggleSection,
    saveAlerts,
    saveBetLimits,
    saveEntryLimits,
    saveDepositLimits,
    saveTimeout,
    saveSelfExclusion,
    alertErrors,
    limitErrors,
    timeoutError,
    exclusionError,
    isAlertLoading,
    isBetLimitLoading,
    isEntryLimitLoading,
    isDepositLimitLoading,
    isTimeoutLoading,
    isExclusionLoading,
    hasAlertsChanged,
    hasEntryAmountChanged,
    hasNumberOfEntriesChanged,
    hasDepositLimitsChanged,
    hasTimeoutChanged,
    hasExclusionChanged,
  } = useGambling();

  return (
    <GamingPage
      expandedSections={expandedSections}
      alerts={alerts}
      limitsTab={limitsTab}
      setLimitsTab={setLimitsTab}
      limits={limits}
      timeout={timeout}
      setTimeout={setTimeout}
      exclusionPeriod={exclusionPeriod}
      setExclusionPeriod={setExclusionPeriod}
      toggleSection={toggleSection}
      handleLimitChange={handleLimitChange}
      handleAlertChange={handleAlertChange}
      saveAlerts={saveAlerts}
      saveBetLimits={saveBetLimits}
      saveEntryLimits={saveEntryLimits}
      saveDepositLimits={saveDepositLimits}
      saveTimeout={saveTimeout}
      saveSelfExclusion={saveSelfExclusion}
      alertErrors={alertErrors}
      limitErrors={limitErrors}
      timeoutError={timeoutError}
      exclusionError={exclusionError}
      isAlertLoading={isAlertLoading}
      isBetLimitLoading={isBetLimitLoading}
      isEntryLimitLoading={isEntryLimitLoading}
      isDepositLimitLoading={isDepositLimitLoading}
      isTimeoutLoading={isTimeoutLoading}
      isExclusionLoading={isExclusionLoading}
      hasAlertsChanged={hasAlertsChanged}
      hasEntryAmountChanged={hasEntryAmountChanged}
      hasNumberOfEntriesChanged={hasNumberOfEntriesChanged}
      hasDepositLimitsChanged={hasDepositLimitsChanged}
      hasTimeoutChanged={hasTimeoutChanged}
      hasExclusionChanged={hasExclusionChanged}
    />
  );
}