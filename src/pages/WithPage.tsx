import { Navigate } from "react-router-dom";
import { WITH_FORM_URL } from "../lib/seo";

export default function WithPage() {
  return <Navigate to={WITH_FORM_URL} replace />;
}
