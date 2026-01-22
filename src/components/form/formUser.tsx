"use client";
import { useEffect, useRef } from "react";
import styles from "./formUser.module.css";
import { FormDataTranslation } from "@/types/test3Props.types";
import { createUserSchema, ValidationMessages } from "@/utils/validation/userSchema";
import { useFormik } from "formik";
import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  addUser,
  updateUser,
  resetForm,
  resetFormHandler,
} from "@/store/userSlice";
import type { User } from "@/types/user.types";

interface FormUserProps {
  translations: FormDataTranslation;
  buttonTranslations: {
    reset: string;
    submit: string;
    edit: string;
  };
  validationMessages: ValidationMessages;
}

const FormUser: React.FC<FormUserProps> = ({
  translations,
  buttonTranslations,
  validationMessages,
}) => {
  const dispatch = useAppDispatch();
  const updatingUser = useAppSelector((state) => state.user.updatingUser);
  const isResetForm = useAppSelector((state) => state.user.isResetForm);
  // for automatic direct to next box citizen id
  const citizenId1Ref = useRef<HTMLInputElement>(null);
  const citizenId2Ref = useRef<HTMLInputElement>(null);
  const citizenId3Ref = useRef<HTMLInputElement>(null);
  const citizenId4Ref = useRef<HTMLInputElement>(null);
  const citizenId5Ref = useRef<HTMLInputElement>(null);

  // for automatic direct to next box birthdate
  const birthDayRef = useRef<HTMLInputElement>(null);
  const birthMonthRef = useRef<HTMLInputElement>(null);
  const birthYearRef = useRef<HTMLInputElement>(null);

  const formik = useFormik<User>({
    initialValues: {
      id: "",
      title: "",
      firstName: "",
      lastName: "",
      birthDay: "",
      birthMonth: "",
      birthYear: "",
      nationality: "",
      citizenId1: "",
      citizenId2: "",
      citizenId3: "",
      citizenId4: "",
      citizenId5: "",
      gender: "",
      phonePrefix: "",
      phone: "",
      passport: "",
      salary: "",
    },
    validationSchema: createUserSchema(validationMessages),
    onSubmit: (values) => {
      console.log("values: ", values);
      if (updatingUser) {
        dispatch(updateUser(values));
      } else {
        const newUser: User = {
          ...values,
          id: Date.now().toString(),
        };
        dispatch(addUser(newUser));
      }
      dispatch(resetForm());
    },
  });

  useEffect(() => {
    if (updatingUser) {
      formik.setValues(updatingUser);
    }
  }, [updatingUser]);

  useEffect(() => {
    if (isResetForm) {
      formik.resetForm();
      dispatch(resetFormHandler());
    }
  }, [isResetForm]);
  useEffect(() => {
    console.log("updatingUser: ", updatingUser);
  }, [updatingUser]);
  const handleCitizenIdChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    maxLength: number,
    nextRef?: React.RefObject<HTMLInputElement>,
  ) => {
    const value = e.target.value;
    formik.handleChange(e);

    if (value.length === maxLength && nextRef?.current) {
      nextRef.current.focus();
    }
  };

  const handleCitizenIdKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    prevRef?: React.RefObject<HTMLInputElement>,
  ) => {
    if (
      e.key === "Backspace" &&
      (e.target as HTMLInputElement).value === "" &&
      prevRef?.current
    ) {
      prevRef.current.focus();
    }
  };

  return (
    <form className={styles.formContainer} onSubmit={formik.handleSubmit}>
      <div className={styles.formRow}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.Title.title}:
            </label>
            <div className="errorContainer">
              <select
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">--</option>
                <option value="mr">{translations.Title.mr}</option>
                <option value="mrs">{translations.Title.mrs}</option>
                <option value="ms">{translations.Title.ms}</option>
              </select>
            </div>
          </div>
          {formik.touched.title && formik.errors.title && (
            <div className={styles.error}>{formik.errors.title}</div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.firstName}:
            </label>
            <input
              type="text"
              name="firstName"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.firstName && formik.errors.firstName && (
            <div className={styles.error}>{formik.errors.firstName}</div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.lastName}:
            </label>
            <input
              type="text"
              name="lastName"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.lastName && formik.errors.lastName && (
            <div className={styles.error}>{formik.errors.lastName}</div>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.birthDay}:
            </label>
            <div className={styles.dateInputs}>
              <input
                ref={birthDayRef}
                type="text"
                name="birthDay"
                placeholder="DD"
                maxLength={2}
                value={formik.values.birthDay}
                onChange={(e) => handleCitizenIdChange(e, 2, birthMonthRef)}
                onKeyDown={(e) => handleCitizenIdKeyDown(e)}
                onBlur={formik.handleBlur}
              />
              <input
                ref={birthMonthRef}
                type="text"
                name="birthMonth"
                placeholder="MM"
                maxLength={2}
                value={formik.values.birthMonth}
                onChange={(e) => handleCitizenIdChange(e, 2, birthYearRef)}
                onKeyDown={(e) => handleCitizenIdKeyDown(e, birthDayRef)}
                onBlur={formik.handleBlur}
              />
              <input
                ref={birthYearRef}
                type="text"
                name="birthYear"
                placeholder="YYYY"
                maxLength={4}
                value={formik.values.birthYear}
                onChange={(e) => handleCitizenIdChange(e, 4)}
                onKeyDown={(e) => handleCitizenIdKeyDown(e, birthMonthRef)}
                onBlur={formik.handleBlur}
              />
            </div>
          </div>
          {(formik.touched.birthDay ||
            formik.touched.birthMonth ||
            formik.touched.birthYear) &&
            (formik.errors.birthDay ||
              formik.errors.birthMonth ||
              formik.errors.birthYear) && (
              <div className={styles.error}>
                {formik.errors.birthDay ||
                  formik.errors.birthMonth ||
                  formik.errors.birthYear}
              </div>
            )}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.Nationality}:
            </label>
            <input
              type="text"
              name="nationality"
              value={formik.values.nationality}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.nationality && formik.errors.nationality && (
            <div className={styles.error}>{formik.errors.nationality}</div>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label>{translations.citizenID}:</label>
          <div className={styles.citizenIdInputs}>
            <input
              ref={citizenId1Ref}
              type="text"
              name="citizenId1"
              maxLength={1}
              value={formik.values.citizenId1}
              onChange={(e) => handleCitizenIdChange(e, 1, citizenId2Ref)}
              onKeyDown={(e) => handleCitizenIdKeyDown(e)}
              onBlur={formik.handleBlur}
            />
            <span>-</span>
            <input
              ref={citizenId2Ref}
              type="text"
              name="citizenId2"
              maxLength={4}
              value={formik.values.citizenId2}
              onChange={(e) => handleCitizenIdChange(e, 4, citizenId3Ref)}
              onKeyDown={(e) => handleCitizenIdKeyDown(e, citizenId1Ref)}
              onBlur={formik.handleBlur}
            />
            <span>-</span>
            <input
              ref={citizenId3Ref}
              type="text"
              name="citizenId3"
              maxLength={5}
              value={formik.values.citizenId3}
              onChange={(e) => handleCitizenIdChange(e, 5, citizenId4Ref)}
              onKeyDown={(e) => handleCitizenIdKeyDown(e, citizenId2Ref)}
              onBlur={formik.handleBlur}
            />
            <span>-</span>
            <input
              ref={citizenId4Ref}
              type="text"
              name="citizenId4"
              maxLength={2}
              value={formik.values.citizenId4}
              onChange={(e) => handleCitizenIdChange(e, 2, citizenId5Ref)}
              onKeyDown={(e) => handleCitizenIdKeyDown(e, citizenId3Ref)}
              onBlur={formik.handleBlur}
            />
            <span>-</span>
            <input
              ref={citizenId5Ref}
              type="text"
              name="citizenId5"
              maxLength={1}
              value={formik.values.citizenId5}
              onChange={(e) => handleCitizenIdChange(e, 1)}
              onKeyDown={(e) => handleCitizenIdKeyDown(e, citizenId4Ref)}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>
      </div>

      <div className={styles.formRow}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.Gender.title}:
            </label>
            <div className={styles.radioGroup}>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formik.values.gender === "male"}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {translations.Gender.male}
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formik.values.gender === "female"}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {translations.Gender.female}
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="unsex"
                  checked={formik.values.gender === "unsex"}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {translations.Gender.unsex}
              </label>
            </div>
          </div>
          {formik.touched.gender && formik.errors.gender && (
            <div className={styles.error}>{formik.errors.gender}</div>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.Phone}:
            </label>
            <div className={styles.phoneInputs}>
              <select
                name="phonePrefix"
                value={formik.values.phonePrefix}
                className={styles.phonePrefix}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="">--</option>
                <option value="+66">+66</option>
              </select>
              <input
                type="text"
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="xxxxxxxxx"
              />
            </div>
          </div>
          {(formik.touched.phonePrefix || formik.touched.phone) &&
            (formik.errors.phonePrefix || formik.errors.phone) && (
              <div className={styles.error}>
                {formik.errors.phonePrefix || formik.errors.phone}
              </div>
            )}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>{translations.passport}:</label>
            <input
              type="text"
              name="passport"
              value={formik.values.passport}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.passport && formik.errors.passport && (
            <div className={styles.error}>{formik.errors.passport}</div>
          )}
        </div>
      </div>
      <div className={styles.formRow}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div className={styles.formGroup}>
            <label>
              <span>*</span>
              {translations.salary}:
            </label>
            <input
              type="text"
              name="salary"
              value={formik.values.salary}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {formik.touched.salary && formik.errors.salary && (
            <div className={styles.error}>{formik.errors.salary}</div>
          )}
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button
          type="button"
          className={styles.resetBtn}
          onClick={() => {
            formik.resetForm();
            dispatch(resetForm());
          }}
        >
          {buttonTranslations.reset}
        </button>
        <button
          type="submit"
          className={styles.submitBtn}
          onClick={() => console.log("Submit clicked, errors:", formik.errors)}
        >
          {updatingUser ? buttonTranslations.edit : buttonTranslations.submit}
        </button>
      </div>
    </form>
  );
};

export default FormUser;
