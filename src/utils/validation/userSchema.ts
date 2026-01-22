import * as yup from "yup";

const nameRegex = /^[A-Za-zก-๙\s]+$/;
const thaiNumberRegex = /^[0-9]+$/;
const phoneRegex = /^[0-9]{6,15}$/;
const salaryRegex = /^[0-9]+$/;
const dayRegex = /^(0?[1-9]|[12][0-9]|3[01])$/; 
const monthRegex = /^(0?[1-9]|1[0-2])$/; 
const yearRegex = /^(19[0-9]{2}|2[0-5][0-9]{2}|2600)$/; 

export interface ValidationMessages {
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

export const createUserSchema = (messages: ValidationMessages) => {
  return yup.object({
    title: yup.string().required(messages.titleRequired),

    firstName: yup
      .string()
      .trim()
      .matches(nameRegex, messages.firstNameMatch)
      .min(2, messages.firstNameMin)
      .required(messages.firstNameRequired),

    lastName: yup
      .string()
      .trim()
      .matches(nameRegex, messages.lastNameMatch)
      .min(2, messages.lastNameMin)
      .required(messages.lastNameRequired),

    birthDay: yup
      .string()
      .matches(dayRegex, messages.birthDayInvalid)
      .required(messages.birthDayRequired),

    birthMonth: yup
      .string()
      .matches(monthRegex, messages.birthMonthInvalid)
      .required(messages.birthMonthRequired),

    birthYear: yup
      .string()
      .matches(yearRegex, messages.birthYearInvalid)
      .required(messages.birthYearRequired),

    nationality: yup.string().required(messages.nationalityRequired),

    citizenId1: yup
      .string()
      .matches(thaiNumberRegex, messages.citizenIdMatch)
      .length(1)
      .optional(),

    citizenId2: yup
      .string()
      .matches(thaiNumberRegex, messages.citizenIdMatch)
      .length(4)
      .optional(),

    citizenId3: yup
      .string()
      .matches(thaiNumberRegex, messages.citizenIdMatch)
      .length(5)
      .optional(),

    citizenId4: yup
      .string()
      .matches(thaiNumberRegex, messages.citizenIdMatch)
      .length(2)
      .optional(),

    citizenId5: yup
      .string()
      .matches(thaiNumberRegex, messages.citizenIdMatch)
      .length(1)
      .optional(),

    gender: yup.string().required(messages.genderRequired),

    phonePrefix: yup
      .string()
      .matches(/^\+?[0-9]+$/, messages.phonePrefixInvalid)
      .required(messages.phonePrefixRequired),

    phone: yup
      .string()
      .matches(phoneRegex, messages.phoneInvalid)
      .required(messages.phoneRequired),

    passport: yup
      .string()
      .optional(),

    salary: yup
      .string()
      .matches(salaryRegex, messages.salaryInvalid)
      .required(messages.salaryRequired),
  });
};
