export enum SupportCategory {
  UNBAN_APPEAL = "unban_appeal",
  STOLEN_PHONE = "stolen_phone",
  ACCOUNT_DEACTIVATION = "account_deactivation",
  OTHER = "other"
}

export interface SupportRequest {
  phoneNumber: string;
  userName: string;
  category: SupportCategory;
  details: string;
}

export interface GeneratedEmail {
  subject: string;
  body: string;
}
