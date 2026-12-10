/** Static copy for /tools/sav-viewer. Used by the page and by its JSON-LD so the two never drift. */

export const SAV_VIEWER_PATH = '/tools/sav-viewer';

export const SAV_VIEWER_TITLE = 'Open a .sav file without SPSS · Free .sav viewer · Tensr';

export const SAV_VIEWER_DESCRIPTION =
  'Free online SPSS .sav and .zsav viewer. See every variable, label and value label, preview the first rows, and download as Excel or CSV. Read in your browser. Nothing is uploaded.';

export const savViewerFaqs = [
  [
    'What is a .sav file?',
    "It's the data file format of IBM SPSS Statistics. It holds survey responses plus the variable names, question labels and answer labels that a CSV loses.",
  ],
  [
    'Is my file uploaded anywhere?',
    'No. The viewer reads it in your browser. Nothing is sent to Tensr unless you choose to open it in Tensr.',
  ],
  [
    'Can I convert .sav to Excel with the labels kept?',
    'Yes. Choose labels or codes for the answers, and the Excel file gets a second sheet listing every variable and its labels.',
  ],
] as const;

export const savViewerSteps = [
  [
    'Drop in your file',
    'Drag a .sav or .zsav file onto the box, or choose one from your computer. It opens on this device, so a large file stays private.',
  ],
  [
    'Check the variables',
    'See every variable with its name, question label, type and value labels. Search by name or wording to find a question fast.',
  ],
  [
    'Preview the data',
    'Switch to the first 50 rows to confirm the file looks right, with answers shown as labels or as the original codes.',
  ],
  [
    'Download Excel or CSV',
    'Pick labels or codes, then download. The Excel file has your data on the first sheet and every variable, label and value label on a second sheet called Variables.',
  ],
] as const;
