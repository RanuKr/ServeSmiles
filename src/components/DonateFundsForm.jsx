import { Formik, Field, Form, ErrorMessage, useField } from "formik";
import * as Yup from "yup";
import image1 from "../images/12.jpeg";
import { useCookies } from "react-cookie";
import { db } from "../firebaseConfig";

import { collection, addDoc } from "firebase/firestore";

// Custom Input
const MyTextInput = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  return (
    <div className="mb-4">
      <label htmlFor={props.name} className="block text-sm font-medium text-gray-600 mb-1">
        {label}
      </label>
      <input
        {...field}
        {...props}
        className={`block w-full mt-1 p-2 border rounded shadow-sm ${
          meta.touched && meta.error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {meta.touched && meta.error ? (
        <div className="text-sm text-red-500">{meta.error}</div>
      ) : null}
    </div>
  );
};

// Custom Checkbox
const MyCheckbox = ({ children, ...props }) => {
  const [field, meta] = useField({ ...props, type: "checkbox" });
  return (
    <div className="mb-4">
      <label className="flex items-center">
        <input
          type="checkbox"
          {...field}
          {...props}
          className={`mr-2 leading-tight ${
            meta.touched && meta.error ? "border-red-500" : "border-gray-300"
          }`}
        />
        <span className="text-sm font-medium text-gray-600">{children}</span>
      </label>
      {meta.touched && meta.error ? (
        <div className="text-sm text-red-500">{meta.error}</div>
      ) : null}
    </div>
  );
};

const DonateFundsForm = () => {
  const [cookies] = useCookies(["user"]);
  const user_id = cookies.user && cookies.user.length > 0 ? cookies.user[0].id : null;

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Formik
        initialValues={{
          name: "",
          email: "",
          amount: "",
          currency: "",
          text: "",
          terms: false,
        }}
        validationSchema={Yup.object({
          name: Yup.string().min(3).required("Name is required"),
          email: Yup.string().email("Invalid email").required("Email is required"),
          amount: Yup.number().min(5).required("Amount is required"),
          currency: Yup.string().required("Currency is required"),
          text: Yup.string(),
          terms: Yup.boolean().oneOf([true], "You must agree to the privacy policy").required(),
        })}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          addDoc(collection(db, "donations"), {
            userId: user_id,
            name: values.name,
            email: values.email,
            amount: values.amount,
            currency: values.currency,
            message: values.text,
            agreedToPrivacy: values.terms,
            createdAt: new Date()
          })
            .then(() => {
              alert("Donation submitted successfully!");
              resetForm();
            })
            .catch((error) => {
              console.error("Firestore error:", error);
              alert("Failed to submit donation. Please try again.");
            })
            .finally(() => {
              setSubmitting(false);
            });
        }}
      >
        {({ isSubmitting }) => (
          <Form className="p-6 bg-white rounded-lg shadow-md w-full max-w-md">
            <div className="mb-4 flex justify-center">
              <img src={image1} alt="Logo" className="w-16 h-16" />
            </div>
            <h2 className="text-2xl font-bold mb-6 text-center">Send Fund Donation</h2>

            <MyTextInput label="Your name" name="name" type="text" />
            <MyTextInput label="Your email" name="email" type="email" />
            <MyTextInput label="Amount" name="amount" type="number" />

            <div className="mb-4">
              <label htmlFor="currency" className="block text-sm font-medium text-gray-600 mb-1">Currency</label>
              <Field name="currency" as="select" className="block w-full mt-1 p-2 border rounded shadow-sm">
                <option value="" disabled>Select currency</option>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </Field>
              <ErrorMessage name="currency" component="div" className="text-sm text-red-500" />
            </div>

            <div className="mb-4">
              <label htmlFor="text" className="block text-sm font-medium text-gray-600 mb-1">Your message</label>
              <Field name="text" as="textarea" className="block w-full mt-1 p-2 border rounded shadow-sm" />
              <ErrorMessage name="text" component="div" className="text-sm text-red-500" />
            </div>

            <MyCheckbox name="terms">Agree with privacy policy</MyCheckbox>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              {isSubmitting ? "Submitting..." : "Send"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default DonateFundsForm;
