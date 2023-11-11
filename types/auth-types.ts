export enum AuthenticationStatuses {
  SIGN_IN_ERROR = "Could not authenticate user",
  SIGN_UP_ERROR = "Could not authenticate user",
  PASSWORDS_DO_NOT_MATCH = "Passwords do not match",
  SUCCESSFUL_SIGN_UP = "Check email to continue sign in process",
  TO_BE_DELETED = "User is to be deleted",
  FORGOT_PASSWORD_ERROR = "Could not send email to reset password",
  SUCCESSFUL_RESET_PASSWORD = "Check email to continue reset password process",
}
