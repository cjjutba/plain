import * as autocomplete from "./autocomplete";
import * as calendar from "./calendar";
import * as combobox from "./combobox";
import * as composer from "./composer";
import * as datePicker from "./date-picker";
import * as fileUpload from "./file-upload";
import * as form from "./form";
import * as inputGroup from "./input-group";
import * as inputOtp from "./input-otp";
import * as searchField from "./search-field";
import * as tagInput from "./tag-input";

/* The example modules for the forms-more components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  "input-otp": inputOtp,
  "input-group": inputGroup,
  "search-field": searchField,
  combobox,
  autocomplete,
  "tag-input": tagInput,
  calendar,
  "date-picker": datePicker,
  "file-upload": fileUpload,
  form,
  composer,
};
