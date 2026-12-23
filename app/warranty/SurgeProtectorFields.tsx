"use client";

import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import TextField from "@mui/material/TextField";
import {
  SurgeProtectorLanguage,
  surgeProtectorCopy,
} from "./surgeProtector";

interface SurgeProtectorFieldsProps {
  language: SurgeProtectorLanguage;
  installed: boolean;
  serialNumber: string;
  error?: string;
  onInstalledChange: (installed: boolean) => void;
  onSerialNumberChange: (value: string) => void;
}

export default function SurgeProtectorFields({
  language,
  installed,
  serialNumber,
  error,
  onInstalledChange,
  onSerialNumberChange,
}: SurgeProtectorFieldsProps) {
  const copy = surgeProtectorCopy[language];

  return (
    <div className="w-full mt-4 mb-2 px-1">
      <FormControl
        sx={{
          width: "100%",
          ".MuiFormControlLabel-label": { fontSize: 14 },
        }}
        variant="standard"
      >
        <FormLabel
          id="surge-protector-installed-label"
          sx={{
            color: "#111111",
            "&.MuiFormLabel-root.Mui-focused": {
              color: "#182887",
            },
          }}
        >
          {copy.label}
        </FormLabel>
        <FormHelperText sx={{ mx: 0, mt: 0.5, mb: 1, color: "#4b5563" }}>
          {copy.helper}
        </FormHelperText>
        <RadioGroup
          row
          sx={{ flexWrap: "wrap" }}
          aria-labelledby="surge-protector-installed-label"
          name="surgeProtectorInstalled"
          value={installed ? copy.yes : copy.no}
          onChange={(event) =>
            onInstalledChange(event.target.value === copy.yes)
          }
        >
          <FormControlLabel
            value={copy.yes}
            control={
              <Radio
                sx={{
                  "&.Mui-checked": {
                    color: "#182887",
                  },
                }}
              />
            }
            label={copy.yes}
          />
          <FormControlLabel
            value={copy.no}
            control={
              <Radio
                sx={{
                  "&.Mui-checked": {
                    color: "#182887",
                  },
                }}
              />
            }
            label={copy.no}
          />
        </RadioGroup>
      </FormControl>

      {installed && (
        <TextField
          type="text"
          label={copy.serialLabel}
          name="surgeProtectorSerialNumber"
          size="small"
          value={serialNumber}
          onChange={(event) => onSerialNumberChange(event.target.value)}
          required
          error={Boolean(error)}
          helperText={error || " "}
          InputLabelProps={{
            sx: {
              maxWidth: "calc(100% - 24px)",
            },
          }}
          sx={{ mt: 1, width: "100%", maxWidth: 420 }}
        />
      )}
    </div>
  );
}
