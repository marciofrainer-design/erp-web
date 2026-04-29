import { useEffect, useState } from "react";
import type { InputGroupBaseProps } from "./types";
import { INPUT_STRING_ERROR_HEIGHT } from "./consts";
import { SpanError } from "../SpanError";

const InputGroupBase = ({ children, width, error, ...props }: InputGroupBaseProps) => {
  const widthClass = width ? `w-${width}` : "w-full";
  const [height, setHeight] = useState<string | number>("auto");
  const heightClass = height ? `h-${height}` : "h-auto";
  const classNameClass = props.className || `w-full bg-surface-container-lowest rounded-md pr-4 focus:ring-2 focus:ring-primary/40 transition-all placeholder:text-outline/60 outline-none h-21 mb-2 border-none placeholder:text-base ${widthClass} ${heightClass}`;

  useEffect(() => {
    if (error) {
      setHeight(INPUT_STRING_ERROR_HEIGHT);
    } else {
      setHeight("auto");
    }
  }, [error]);

  return <div className={classNameClass}>{children}
    {error ? (
      <SpanError error={error} />
    ) : null}
  </div>;
};

export { InputGroupBase };
