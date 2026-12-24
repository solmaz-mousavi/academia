export type VariantType = "info" | "success" | "danger" | "warning";
export type ButtonProps = {
  type?: "button" | "submit";
  disable?: boolean;
  variant?: VariantType;
  children: React.ReactNode;
  onClick?: () => void;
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

export type SelectProps = {
  name: string;
  defaultValue?: string;
  optioins: { value: string; label: string }[];
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  onBlur?: React.FocusEventHandler<HTMLSelectElement>;
  className?: string;
};

export type TextareaProps = {
  name: string;
  defaultValue?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  className?: { root?: string; input?: string };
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
