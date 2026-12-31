import { QrCodeForm } from "@/features/qr-code-form";
import { SettingsForm } from "@/features/settings-form";
import { FormPage } from "@/shared/ui/templates/form-page";
import { AccountPanel } from "./account-panel";

export const SettingsRoute = () => (
  <FormPage>
    <SettingsForm ownPanels={{ qr: <QrCodeForm />, account: <AccountPanel /> }} />
  </FormPage>
);
