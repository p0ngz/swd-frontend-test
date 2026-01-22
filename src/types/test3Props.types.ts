export interface TitleTranslation {
  title: string;
  mr: string;
  mrs: string;
  ms: string;
}

export interface GenderTranslation {
  title: string;
  male: string;
  female: string;
  unsex: string;
}

export interface FormDataTranslation {
  Title: TitleTranslation;
  firstName: string;
  lastName: string;
  birthDay: string;
  Nationality: string;
  citizenID: string;
  Gender: GenderTranslation;
  Phone: string;
  passport: string;
  salary: string;
}

export interface NationalityTranslation {
  title: string;
  thai: string;
}

export interface TableButtonTranslation {
  title: string;
  edit: string;
  delete: string;
  previous: string;
  next: string;
  selectedAll: string;
}

export interface TableTranslation {
  isLoading: string;
  Gender: GenderTranslation;
  Phone: string;
  Nationality: NationalityTranslation;
  button: TableButtonTranslation;
}

export interface ValidationTranslation {
  titleRequired: string;
  firstNameRequired: string;
  firstNameMatch: string;
  firstNameMin: string;
  lastNameRequired: string;
  lastNameMatch: string;
  lastNameMin: string;
  birthDayRequired: string;
  birthDayInvalid: string;
  birthMonthRequired: string;
  birthMonthInvalid: string;
  birthYearRequired: string;
  birthYearInvalid: string;
  nationalityRequired: string;
  citizenIdMatch: string;
  genderRequired: string;
  phonePrefixRequired: string;
  phonePrefixInvalid: string;
  phoneRequired: string;
  phoneInvalid: string;
  salaryRequired: string;
  salaryInvalid: string;
}

export interface Test3Translation {
  title: string;
  formData: FormDataTranslation;
  button: {
    reset: string;
    submit: string;
  };
  table: TableTranslation;
  validation: ValidationTranslation;
}
