export const WIDTH_INTEGER_COLUMN = "w-18";
export const WIDTH_STRING_COLUMN = "w-80";
export const WIDTH_SHORTSTRING_COLUMN = "w-18";
export const WIDTH_DATE_COLUMN = "w-32";
export const WIDTH_BOOLEAN_COLUMN = "w-12";

export const ControllerPrefix = "api/";
export const ControllerSuffix = "";

export const DATASNAP_ERROR_EVENT = "datasnap:error-message";
export const SHOW_DATASNAP_MESSAGE = import.meta.env.DEV &&
  import.meta.env.VITE_SHOW_DATASNAP_MESSAGE === 'true';