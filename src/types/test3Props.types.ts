export interface GenderTranslation {
  title: string;
  male: string;
  female: string;
}

export interface FormDataTranslation {
  title: string;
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

export interface FormTableTranslation {
  title: string;
  formData: FormDataTranslation;
  table: TableTranslation;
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

export interface Test3Translation {
  title: string;
  formData: FormDataTranslation;
  table: TableTranslation;
}
