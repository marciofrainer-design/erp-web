export type InputGroupBaseProps = React.ComponentProps<"input"> & {
  width?: string | number;
  children: React.ReactNode;
  error?: string;
};