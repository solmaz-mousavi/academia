export type VariantType = "info" | "success" | "danger" | "warning";
export type ButtonProps = {
  type?: "button" | "submit";
  disable?: boolean;
  variant?: VariantType;
  children: React.ReactNode;
  className?: string;
};

export type InputProps = {
  name: string;
  type?: "text" | "password";
  defaultValue?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  className?: string;
};

export type TextareaProps = {
  name: string;
  defaultValue?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  className?: string;
};

export type UploaderProps = {
  name: string;
  fileType?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  className?: string;
};
