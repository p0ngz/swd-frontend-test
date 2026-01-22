"use client";
import { Test3Translation } from "@/types/test3Props.types";
import FormUser from "@/components/form/formUser";
import TableUser from "@/components/table/tableUser";
import styles from "./pageClient.module.css";
interface PageTest3ClientProps {
  translation: Test3Translation;
}

export default function PageClient({ translation }: PageTest3ClientProps) {
  return (
    <div id="test3-page-client">
      <h1>{translation.title}</h1>
      <div id="form-data-container" className="formContainer">
        <FormUser 
          translations={translation.formData}
          buttonTranslations={translation.button}
          validationMessages={translation.validation}
        />
      </div>
      <div id="table-container">
        <TableUser translations={translation.table} />
      </div>
    </div>
  );
}
