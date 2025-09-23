// src/components/NoteForm/NoteForm.tsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import css from "./NoteForm.module.css";
import type { NewNote } from "../../types/note";

interface Props {
  onSubmit: (payload: NewNote) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

const TAGS = ["Todo", "Work", "Personal", "Meeting", "Shopping"] as const;

const NoteSchema = Yup.object({
  title: Yup.string()
    .min(3, "Min 3 chars")
    .max(50, "Max 50 chars")
    .required("Required"),
  content: Yup.string().max(500, "Max 500 chars"),
  tag: Yup.mixed<NewNote["tag"]>()
    .oneOf(TAGS as unknown as string[], "Invalid tag")
    .required("Required"),
});

export default function NoteForm({ onSubmit, onCancel, isSubmitting }: Props) {
  const initialValues: NewNote = { title: "", content: "", tag: "Todo" };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={NoteSchema}
      onSubmit={(values) => onSubmit(values)}
    >
      {({ isSubmitting: formikSubmitting }) => {
        const disabled = isSubmitting || formikSubmitting;

        return (
          <Form className={css.form}>
            <div className={css.formGroup}>
              <label htmlFor="title">Title</label>
              <Field
                id="title"
                type="text"
                name="title"
                className={css.input}
              />
              <ErrorMessage
                component="span"
                name="title"
                className={css.error}
              />
            </div>

            <div className={css.formGroup}>
              <label htmlFor="content">Content</label>
              <Field
                as="textarea"
                id="content"
                name="content"
                rows={8}
                className={css.textarea}
              />
              <ErrorMessage
                component="span"
                name="title"
                className={css.error}
              />
            </div>

            <div className={css.formGroup}>
              <label htmlFor="tag">Tag</label>
              <Field as="select" id="tag" name="tag" className={css.select}>
                <option value="Todo">Todo</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Meeting">Meeting</option>
                <option value="Shopping">Shopping</option>
              </Field>
              <ErrorMessage
                component="span"
                name="title"
                className={css.error}
              />
            </div>

            <div className={css.actions}>
              <button
                type="button"
                className={css.cancelButton}
                onClick={onCancel}
                disabled={disabled}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={css.submitButton}
                disabled={disabled}
              >
                {disabled ? "Creating…" : "Create note"}
              </button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
