const API_NAMESPACE = 'api/v1';

const METHODS = {
  get: 'GET',
  post: 'POST',
  put: 'PUT',
  delete: 'DELETE',
};

const isFormData = (payload) => payload instanceof FormData;

const filterEmptyPayload = (payload) => {
  if (isFormData(payload)) return payload;
  const updatedPayload = {};
  Object.keys(payload || {}).forEach((key) => {
    if (
      !(
        payload[key] === null ||
        payload[key] === undefined ||
        payload[key] === ''
      )
    ) {
      updatedPayload[key] = payload[key];
    }
  });
  return updatedPayload;
};

const MESSAGES = {
  RequestInputValidationError: 'Invalid request data provided.',
  ResponseInputValidationError: 'Response data validation failed.',
  SocketRequestInputValidationError: 'Invalid socket request data provided.',
  SocketResponseValidationError: 'Socket response validation failed.',
  InternalServerError: 'An internal server error occurred.',
  InvalidSocketArgumentError: 'Invalid arguments provided for socket request.',
  AuthenticationErrorType: 'Access token is expired or not provided.',
  UserDoesNotExistsErrorType: 'The requested user does not exist.',
  serviceErrorType: 'The requested service is currently unavailable.',
  BonusActivateErrorType: 'Failed to activate the bonus.',
  CancelSuccessErrorType: 'The operation was successfully cancelled.',
  UserInactiveErrorType: 'The user account is currently inactive.',
  WrongPasswordErrorType: 'The provided password is incorrect.',
  EmailNotVerifiedErrorType: 'The email address has not been verified.',
  UsernameOrEmailAlreadyExistsErrorType:
    'The username or email already exists.',
  UserNotLoggedInErrorType: 'The user is not logged in.',
  SessionExpiredErrorType: 'The session has expired.',
  UsernameIsTakenErrorType: 'The username is already taken.',
  PhoneIsTakenErrorType: 'The phone number is already taken.',
  LimitNotFoundErrorType: 'The specified limit was not found.',
  InvalidTimeUnitErrorType: 'The provided time unit is invalid.',
  InvalidValueErrorType: 'The provided value is invalid.',
  ExcludedPermanentlyPleaseContactProviderErrorType:
    'You are permanently excluded, please contact the provider.',
  InvalidEventIdCombinationErrorType: 'The event ID combination is invalid.',
  InvalidWalletIdErrorType: 'The wallet ID is invalid.',
  NotEnoughAmountErrorType: 'Insufficient amount available.',
  AccessTokenNotFoundErrorType: 'Access token was not found.',
  BettingIsDiabledErrorType: 'Betting is currently disabled.',
  MinStakeRequiredErrorType: 'Minimum stake is required.',
  OddsShuldBeInRangeErrorType: 'Odds should be within the allowed range.',
  InvalidSportIdErrorType: 'The sport ID is invalid.',
  YourCountryIsNotListedErrorType: 'Your country is not listed.',
  InvalidBonusIdErrorType: 'The bonus ID is invalid.',
  ExcludedTemporarilyErrorType: 'You are temporarily excluded.',
  InvalidAddressIdErrorType: 'The address ID is invalid.',
  InvalidTokenErrorType: 'The token is invalid.',
  WrongTokenTypeErrorType: 'The token type is incorrect.',
  FileDoesNotExistsErrorType: 'The file does not exist.',
  InvalidDocumentLabelIdErrorType: 'The document label ID is invalid.',
  DocumentIsApprovedErrorType: 'The document is already approved.',
  InvalidDocumentIdErrorType: 'The document ID is invalid.',
  InvalidBonusErrorType: 'The bonus is invalid.',
  BonusAlreadyActiveErrorType: 'The bonus is already active.',
  CashoutNotAllowedErrorType: 'Cashout is not allowed.',
  FileFormatNotSupportedErrorType: 'The file format is not supported.',
  DailyBetLimitExceededErrorType: 'Daily bet limit has been exceeded.',
  WeeklyBetLimitExceededErrorType: 'Weekly bet limit has been exceeded.',
  MonthlyBetLimitExceededErrorType: 'Monthly bet limit has been exceeded.',
  ServiceUnavailableErrorType: 'The service is currently unavailable.',
  BlockedTransactionErrorType: 'The transaction is blocked.',
  AddressAlreadyExistsErrorType: 'The address already exists.',
  TournamentDoesNotExistErrorType: 'The tournament does not exist.',
  TournamentNotActiveErrorType: 'The tournament is not active.',
  RegistrationEndDateErrorType: 'Tournament registration has closed.',
  BalanceErrorType: 'Insufficient balance.',
  TournamentsAlreadyEnrolledErrorType:
    'User is already enrolled in the tournament.',
  TournamentPlayerLimitReachedErrorType:
    'Tournament player limit has been reached.',
  NoRebuyLimitErrorType: 'Tournament rebuy limit has been reached.',
  NotEnrolledInTournamentErrorType: 'User is not enrolled in the tournament.',
  ActiveBonusExistErrorType: 'An active bonus already exists.',
  BonusCancelledExistErrorType: 'The bonus has already been cancelled.',
  EmailAlreadyVerifiedErrorType: 'The email is already verified.',
  BonusTypeAlreadyAvailedErrorType: 'The bonus type has already been availed.',
  InvalidAggregatorType: 'The aggregator type is invalid.',
  TransactionAlreadyExistsErrorType: 'The transaction already exists.',
  DepositNotAllowedErrorType: 'Deposit is not allowed.',
  WithdrawNotAllowedErrorType: 'Withdrawal is not allowed.',
  MinimumDepositLimitErrorType: 'Minimum deposit limit not met.',
  MaximumDepositLimitErrorType: 'Maximum deposit limit exceeded.',
  MinimumWithdrawLimitErrorType: 'Minimum withdrawal limit not met.',
  MaximumWithdrawLimitErrorType: 'Maximum withdrawal limit exceeded.',
  WeeklyDepositLimitErrorType: 'You have crossed the weekly deposit limit.',
  DailyDepositLimitErrorType: 'You have crossed the daily deposit limit.',
  MonthlyDepositLimitErrorType: 'You have crossed the monthly deposit limit.',
  SetDepositLimitErrorTypes:
    'You have not set the deposit limits, please set the deposit limits to proceed further.',
  KycNotDoneErrorType: 'Please complete your KYC.',
  PaymentProviderNotExistErrorType: 'The payment provider was not found.',
  NotificationSubscriptionExistErrorType:
    'Notification subscription already exists.',
  PaymentGatewayErrorType: 'A payment error occurred.',
  CurrencyNotAvailableErrorType: 'The currency is not available.',
  InvalidReferralCodeErrorType: 'The referral code is invalid.',
  ReferralLimitExceededErrorType: 'Referral limit has been exceeded.',
  ThisGroupAlreadyJoinedErrorType: 'This group has already been joined.',
  GroupNotExistErrorType: 'The group does not exist.',
  KycStatusErrorType: 'You need to complete KYC to access the chat.',
  TotalWagerErrorType: 'Total wagering level is less than the required wager.',
  RankingLevelErrorType: 'Your rank is less than the required rank.',
  ReferralInActiveErrorType: 'The referral is inactive.',
  InvalidInputErrorType: 'Invalid input provided.',
  ChatRainNotFoundErrorType: 'Invalid chat rain.',
  ChatRainClosedErrorType: 'This chat rain has closed.',
  UserNotExistsErrorType: 'User does not exist.',
  UserCanNotReportErrorType: 'You cannot block yourself.',
  InvalidAccessErrorType: 'Invalid access.',
  ThemeNotFoundErrorType: 'Theme not found.',
  MessageTypeMissMatchErrorType:
    'Message type does not match with message body.',
    TimeoutEnabledErrorType:"You have taken break for sometime. Check your timeout setting",
  ExceedChatLengthErrorType: 'Message length exceeded.',
  GroupNotJoinedByUserErrorType: 'Group not joined.',
  GroupMissingrErrorType: 'Group not present.',
  UserDoesNotJoinedThisGroupErrorType: 'User has not joined this group.',
  ThisGroupIsNotGlobalErrorType: 'This group is not global.',
  MessageThreadDoestNotExistsErrorType: 'Message thread does not exist.',
  InvalidTagErrorType: 'User does not belong to tag.',
  UserPaySafeUserNotExistsErrorType: 'Something went wrong, try again!',
  UserWithdrawRequestAlreadyExistErrorType:
    'This withdraw transaction is already approved.',
  UserPaySafeUsertransactionFailedErrorType:
    'Failed! Your email is not a registered Skrill email, please use a valid Skrill email!',
  UserWalletInsufficientAmount: 'Insufficient amount in your wallet.',
  UserBannedChatErrorType: 'You are banned from the current chat!',
  UserDisputeResolutionResolved: 'Issue already resolved!',
  PasswordNotMatchErrorType: 'The passwords do not match.',
  WithdrawRequestDoesNotExistsErrorType:
    'The withdrawal request does not exist.',
  WithdrawRequestAlreadyExistsErrorType:
    'The withdrawal request already exists.',
  IncorrectOldPasswordError: 'Old password is incorrect, please try again',
  DailyBetLimitErrorType:"you have cross Daily bet limit",
  EXCLUDED_PERMANENTLY_PLEASE_CONTACT_PROVIDER:"User expcluded permanently!",
  USER_DOES_NOT_EXISTS:"User doesn't exists"
};

export { API_NAMESPACE, METHODS, filterEmptyPayload, MESSAGES };
