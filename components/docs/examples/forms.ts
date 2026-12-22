import * as checkbox from "./checkbox";
import * as field from "./field";
import * as input from "./input";
import * as label from "./label";
import * as numberField from "./number-field";
import * as radioGroup from "./radio-group";
import * as select from "./select";
import * as slider from "./slider";
import * as switchExamples from "./switch";
import * as textarea from "./textarea";

/* The example modules for the forms components, keyed by component name. */
export const EXAMPLES: Record<string, Record<string, React.ComponentType>> = {
  input,
  textarea,
  label,
  select,
  checkbox,
  switch: switchExamples,
  field,
  "radio-group": radioGroup,
  slider,
  "number-field": numberField,
};
