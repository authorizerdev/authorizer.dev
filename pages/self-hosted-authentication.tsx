import LandingPage from "../components/LandingPage";
import { SELF_HOSTED } from "../constants/landing";

export default function Page() {
  return <LandingPage content={SELF_HOSTED} />;
}
