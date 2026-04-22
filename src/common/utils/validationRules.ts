import { validateProps } from "../../common/types";

export default function validate(values: validateProps) {
  let errors = {} as validateProps;

  if (!values.name) {
    errors.name = "Nome é requerido";
  }
  if (!values.email) {
    errors.email = "Endereço de email é requerido";
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = "Endereço de email é requerido";
  }
  if (!values.message) {
    errors.message = "Mensagem é requerida";
  }
  return errors;
}
