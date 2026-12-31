"use client";

import { useRef, useState } from "react";
import { Download } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { settingsDictionary } from "@/entities/settings";
import { ICON_SIZE } from "@/shared/config/icon";
import { useDictionary } from "@/shared/i18n";
import { Button } from "@/shared/ui/controls/button";
import { Input } from "@/shared/ui/controls/input";
import { Field } from "@/shared/ui/form/field";
import { FormActions } from "@/shared/ui/form/form-actions";
import { toast } from "@/shared/ui/overlays/toast";
import { downloadPng } from "../lib/download-png";
import { toFileName } from "../lib/to-file-name";
import { toQrLink } from "../lib/to-qr-link";
import "./qr-code-form.css";

const QR_SIZE = 220;

// Код для печати: вставили ссылку и скачали. Нигде не хранится, на ту же ссылку получится тот же код
export const QrCodeForm = () => {
  const { qr } = useDictionary(settingsDictionary);
  const codeRef = useRef<SVGSVGElement>(null);
  const [value, setValue] = useState("");
  const link = toQrLink(value);

  const download = (url: string) => {
    if (!codeRef.current) return;
    downloadPng(codeRef.current, toFileName(url)).catch(() => toast.error(qr.notDownloaded));
  };

  return (
    <>
      <Field label={qr.link} htmlFor="qr-link" hint={qr.linkHint}>
        <Input
          id="qr-link"
          type="url"
          autoComplete="off"
          textCase="none"
          placeholder="instagram.com/milady"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </Field>
      {link && (
        <>
          <div className="qr-card">
            <QRCodeSVG ref={codeRef} value={link} size={QR_SIZE} marginSize={2} />
          </div>
          <a className="qr-link" href={link} target="_blank" rel="noreferrer">
            {link}
          </a>
          <FormActions>
            <Button onClick={() => download(link)}>
              <Download size={ICON_SIZE.medium} />
              {qr.download}
            </Button>
          </FormActions>
        </>
      )}
    </>
  );
};
