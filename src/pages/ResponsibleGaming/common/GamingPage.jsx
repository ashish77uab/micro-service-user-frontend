import CustomButton from "../../../components/common/CustomButton/CustomButton";
import CustomInputField from "../../../components/common/CustomInputField/CustomInputField";
import { LIMITS_FIELD_CONFIG, LIMITS_TABS } from "../constants";

const CustomCollapsibleSection = ({ title, isExpanded, onToggle, children }) => (
  <div className="mb-6 bg-muted rounded-lg shadow-sm overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full cursor-pointer px-6 py-4 flex items-center justify-between bg-card hover:bg-state-hover transition-colors"
    >
      <h2 className="text-xl font-semibold text-gray-to-white-900">{title}</h2>
      <svg
        className={`w-6 h-6 text-gray-to-white-600 transition-transform ${isExpanded ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    {isExpanded && (
      <div className="px-6 py-4 border-t border-border">
        {children}
      </div>
    )}
  </div>
);

const GeneralSection = () => (
  <div className="space-y-4 text-gray-to-white-700">
    <p>
      We at Stream DFS strive to offer the most exciting complement to the
      sports viewing experience for you and your friends. Importantly, we want
      to provide you with that experience in a safe, reliable and responsible
      manner.
    </p>
    <p>
      Please know that we are here to help you at any time, and have designed
      the following limit, alert and safety protocols for your gameplay use.
    </p>
  </div>
);

const BalanceSection = () => (
  <>
    <p className="text-gray-to-white-700 mb-6">
      Connect with a Kindbridge clinical counselor! Interested in learning more?
    </p>
    <CustomButton
      buttonType="primary"
      onClick={() => window.open("http://103.189.172.184:8005/", "_blank")}
      className="!w-full sm:!w-auto mb-4"
    >
      Visit Stream DFS
    </CustomButton>
    <p className="text-yellow-600 font-medium">
      Use your Stream DFS email address to get your free sessions with a
      Kindbridge clinical counselor.
    </p>
  </>
);

const AlertsSection = ({ alerts, onAlertChange, onSave, isLoading, errors }) => (
  <>
    <div className="space-y-4 text-gray-to-white-700 mb-6">
      <p>
        Set alerts to get notified when you have placed over a certain amount of
        money on lineups in a day, week, or month. Alerts can be modified at any
        time.
      </p>
      <p>If you want to cancel your alerts, clear the field.</p>
    </div>

    <h3 className="text-sm font-bold text-yellow-600 mb-6">ALERT ME</h3>

    <div className="space-y-6 mb-6">
      <CustomInputField
        classInnerWrapper="!rounded-md"
        classInputWrapper="!rounded-md"
        classInputField="!rounded-md"
        inputType="textField"
        type="text"
        label="If my daily contest lineups reach / exceed:"
        placeholder="Enter amount..."
        value={alerts.daily}
        onChange={(e) => onAlertChange("daily", e.target.value)}
        errorText={errors?.daily}
        classErrorText="text-danger-1000 text-xs"
      />
      <CustomInputField
        inputType="textField"
        classInnerWrapper="!rounded-md"
        classInputWrapper="!rounded-md"
        classInputField="!rounded-md"
        type="text"
        label="If my weekly contest lineups reach / exceed:"
        placeholder="Enter amount..."
        value={alerts.weekly}
        onChange={(e) => onAlertChange("weekly", e.target.value)}
        errorText={errors?.weekly}
        classErrorText="text-danger-1000 text-xs"
      />
      <CustomInputField
        inputType="textField"
        classInnerWrapper="!rounded-md"
        classInputWrapper="!rounded-md"
        classInputField="!rounded-md"
        type="text"
        label="If my monthly contest lineups reach / exceed:"
        placeholder="Enter amount..."
        value={alerts.monthly}
        onChange={(e) => onAlertChange("monthly", e.target.value)}
        errorText={errors?.monthly}
        classErrorText="text-danger-1000 text-xs"
      />
    </div>
    <div className="flex justify-end">
      <CustomButton
        buttonType="primary"
        onClick={onSave}
        disabled={isLoading}
        isLoading={isLoading}
      >
        Save
      </CustomButton>
    </div>
  </>
);


const LimitsSection = ({
  limits,
  onLimitChange,
  activeTab,
  setActiveTab,
  onSaveBet,
  onSaveEntry,
  onSaveDeposit,
  isBetLoading,
  isEntryLoading,
  isDepositLoading,
  errors,
}) => {
  const config = LIMITS_FIELD_CONFIG[activeTab];

  const saveHandlers = {
    onSaveBet,
    onSaveEntry,
    onSaveDeposit,
  };

  const loadingMap = {
    isBetLoading,
    isEntryLoading,
    isDepositLoading,
  };

  return (
    <>
      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        {LIMITS_TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-6 py-3 font-medium transition-colors ${activeTab === key
                ? "text-gray-to-white-900 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-to-white-700"
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Description */}
      <div className="space-y-4 text-gray-to-white-700 mb-6">
        <p>
          Set limits around how much you can play, and how much you can deposit.
          Once set, these limits can not be increased for 90 days.
        </p>
        <p className="font-medium">
          If you want to cancel your limits after 90 days, clear the field.
        </p>
      </div>

      <h3 className="text-sm font-bold text-yellow-600 mb-6">LIMIT ME</h3>

      {/* Inputs */}
      <div className="space-y-6 mb-6">
        {config.fields.map(({ key, label }) => (
          <CustomInputField
            key={key}
            inputType="textField"
            classInnerWrapper="!rounded-md"
            classInputWrapper="!rounded-md"
            classInputField="!rounded-md"
            type={config.type}
            label={label}
            placeholder={
              config.type === "number" ? "Enter number..." : "Enter amount..."
            }
            value={limits[activeTab][key]}
            onChange={(e) =>
              onLimitChange(activeTab, key, e.target.value)
            }
            errorText={errors?.[`${activeTab}.${key}`]}
            classErrorText="text-danger-1000 text-xs"
          />
        ))}
      </div>

      {/* Deposit Info */}
      {activeTab === "depositLimits" && (
        <div className="space-y-3 text-sm text-gray-to-white-700 mb-6 bg-card p-4 rounded-lg">
          <p className="font-medium">
            Net deposit limits for individuals under 21:
          </p>
          <p>18-year-olds: $1,500/month</p>
          <p>19-year-olds: $3,000/month</p>
          <p>20-year-olds: $5,000/month</p>
          <p className="mt-3">
            Massachusetts residents: $1,000/month cap. Contact{" "}
            <a href="#" className="text-purple-600 hover:underline">
              customer support
            </a>{" "}
            for increases.
          </p>
        </div>
      )}

      {/* Save Button */}
      <div className="flex justify-end">
        <CustomButton
          buttonType="primary"
          onClick={saveHandlers[config.saveHandler]}
          disabled={loadingMap[config.loading]}
          isLoading={loadingMap[config.loading]}
        >
          Save
        </CustomButton>
      </div>
    </>
  );
};

const TimeoutSection = ({ timeout, onTimeoutChange, onSave, isLoading, error, hasChanged }) => (
  <>
    <p className="text-gray-to-white-700 mb-6">
      Need a break? Set a timeout between 1-30 days. During this time, you will
      not be able to submit entries or deposit (though you can still log in and
      withdraw funds).
    </p>

    <CustomInputField
      inputType="textField"
      classInnerWrapper="!rounded-md"
      classInputWrapper="!rounded-md"
      classInputField="!rounded-md"
      type="number"
      label="Timeout Length"
      placeholder="Enter number of days..."
      value={timeout}
      onChange={(e) => onTimeoutChange(e.target.value)}
      errorText={error}
      classErrorText="text-danger-1000 text-xs"
    />
    <p className="text-xs text-gray-500 mt-2 mb-6">Min of 1, max of 30.</p>

    <CustomButton
      buttonType="primary"
      onClick={onSave}
      disabled={isLoading || !hasChanged}
      isLoading={isLoading}
    >
      Save
    </CustomButton>
  </>
);

const SelfExclusionSection = ({
  exclusionPeriod,
  onExclusionChange,
  onSave,
  isLoading,
  error,
  hasChanged
}) => (
  <>
    <p className="text-gray-to-white-700 mb-6">
      You may exclude yourself from playing Stream DFS for a set amount of time.
      During this time you will not be able to play or log in to your account.
    </p>

    <div className="mb-6">
      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
        Exclusion Period
      </label>
      <select
        value={exclusionPeriod}
        onChange={(e) => onExclusionChange(e.target.value)}
        className={`w-full px-4 py-3 bg-input border ${error ? "border-red-500" : "border-border"
          } rounded-lg focus:outline-none focus:ring-2 ${error ? "focus:ring-red-500" : "focus:ring-purple-500"
          } focus:border-transparent text-gray-to-white-900`}
      >
        <option value="">Select</option>
        <option value="LIFETIME">LIFETIME</option>
        <option value="1M">1 Month</option>
        <option value="2M">2 Month</option>
        <option value="3M">3 Month</option>
        <option value="6M">6 Month</option>
      </select>
      {error && (
        <p className="text-red-500 text-sm mt-1 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>

    <CustomButton
      buttonType="primary"
      onClick={onSave}
      disabled={isLoading || !hasChanged}
      isLoading={isLoading}
    >
      Save
    </CustomButton>
  </>
);

const AdditionalInfoSection = () => (
  <div className="space-y-4 text-gray-to-white-700 bg-card p-6 rounded-lg shadow-sm">
    <p className="font-semibold">Additional Information:</p>
    <p>
      Like many other addictions, compulsive play includes uncontrollable urges,
      which, if left unchecked, could result in financial hardship. Anyone could
      be susceptible to compulsive play regardless of age, gender, race, or
      financial status. Once detected, compulsive play can be successfully
      treated. The key is early detection in order to avoid adverse and dire
      consequences. If you feel you have a compulsive-play problem, we urge you
      to seek assistance.
    </p>

    <p className="font-medium">Compulsive-play warning signs include:</p>
    <ul className="list-disc pl-6 space-y-1">
      <li>Playing more in order to recoup or chase previous losses.</li>
      <li>
        Sacrificing time from family or work in order to participate in
        tournaments.
      </li>
      <li>Repeated inability to stop or control participating.</li>
      <li>Borrowing money to participate or to pay off previous losses.</li>
      <li>Neglecting one's family or oneself due to excessive play.</li>
      <li>Lying or not being truthful about time or money lost to playing.</li>
      <li>Selling or pawning personal property to play.</li>
      <li>Feelings of hopelessness, depression, or suicide.</li>
    </ul>

    <p className="mt-4">
      If you or someone you know is or may be experiencing a compulsive-play
      problem, it is important to remember that assistance, intervention, and
      treatment are available.
    </p>

    <p className="font-medium mt-4">
      Resources that are committed to providing professional and compassionate
      service to all interested persons include:
    </p>

    <p className="mt-3">
      Call: 1-800-426-2537 or access{" "}
      <a
        href="https://www.800gambler.org"
        className="text-purple-600 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        www.800gambler.org
      </a>
    </p>

    <p>
      Call: 1-800-522-4700 National Council on Problem Gambling or access{" "}
      <a
        href="https://www.ncpgambling.org"
        className="text-purple-600 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        www.ncpgambling.org
      </a>
    </p>

    <p className="mt-3">
      If you are in Arizona, call the toll-free Arizona statewide helpline at
      1-800-NEXTSTEP or text NEXT-STEP to 53342. You may also visit{" "}
      <a
        href="https://problemgambling.az.gov/"
        className="text-purple-600 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        https://problemgambling.az.gov/
      </a>
    </p>
  </div>
);

export default function GamingPage({
  expandedSections,
  setExclusionPeriod,
  exclusionPeriod,
  timeout,
  setLimitsTab,
  limitsTab,
  handleLimitChange,
  toggleSection,
  limits,
  handleAlertChange,
  alerts,
  saveAlerts,
  saveBetLimits,
  saveEntryLimits,
  saveDepositLimits,
  saveTimeout,
  saveSelfExclusion,
  setTimeout,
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
}) {
  return (
    <div className="min-h-screen bg-profile-pages py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-to-white-900 mb-4">
            Responsible Gaming
          </h1>
          <p className="text-gray-to-white-600 text-lg">
            Stream DFS is committed to providing you with proactive resources
            and support to have responsible fun.
          </p>
        </div>

        <CustomCollapsibleSection
          title="General"
          isExpanded={expandedSections.general}
          onToggle={() => toggleSection("general")}
        >
          <GeneralSection />
        </CustomCollapsibleSection>

        <CustomCollapsibleSection
          title="Are you struggling to balance gaming with daily life?"
          isExpanded={expandedSections.balance}
          onToggle={() => toggleSection("balance")}
        >
          <BalanceSection />
        </CustomCollapsibleSection>

        <CustomCollapsibleSection
          title="Alerts"
          isExpanded={expandedSections.alerts}
          onToggle={() => toggleSection("alerts")}
        >
          <AlertsSection
            alerts={alerts}
            onAlertChange={handleAlertChange}
            onSave={saveAlerts}
            isLoading={isAlertLoading}
            errors={alertErrors}
            hasChanged={hasAlertsChanged}
          />
        </CustomCollapsibleSection>

        <CustomCollapsibleSection
          title="Limits"
          isExpanded={expandedSections.limits}
          onToggle={() => toggleSection("limits")}
        >
          <LimitsSection
            limits={limits}
            onLimitChange={handleLimitChange}
            activeTab={limitsTab}
            setActiveTab={setLimitsTab}
            onSaveBet={saveBetLimits}
            onSaveEntry={saveEntryLimits}
            onSaveDeposit={saveDepositLimits}
            isBetLoading={isBetLimitLoading}
            isEntryLoading={isEntryLimitLoading}
            isDepositLoading={isDepositLimitLoading}
            errors={limitErrors}
            hasEntryAmountChanged={hasEntryAmountChanged}
            hasNumberOfEntriesChanged={hasNumberOfEntriesChanged}
            hasDepositLimitsChanged={hasDepositLimitsChanged}
          />
        </CustomCollapsibleSection>

        <CustomCollapsibleSection
          title="Timeout"
          isExpanded={expandedSections.timeout}
          onToggle={() => toggleSection("timeout")}
        >
          <TimeoutSection
            timeout={timeout}
            onTimeoutChange={setTimeout}
            onSave={saveTimeout}
            isLoading={isTimeoutLoading}
            error={timeoutError}
            hasChanged={hasTimeoutChanged}
          />
        </CustomCollapsibleSection>

        <CustomCollapsibleSection
          title="Self Exclusion"
          isExpanded={expandedSections.selfExclusion}
          onToggle={() => toggleSection("selfExclusion")}
        >
          <SelfExclusionSection
            exclusionPeriod={exclusionPeriod}
            onExclusionChange={setExclusionPeriod}
            onSave={saveSelfExclusion}
            isLoading={isExclusionLoading}
            error={exclusionError}
            hasChanged={hasExclusionChanged}
          />
        </CustomCollapsibleSection>
        <AdditionalInfoSection />
      </div>
    </div>
  );
}