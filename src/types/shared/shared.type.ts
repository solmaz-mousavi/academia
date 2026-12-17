export type ColorType =
  | "primary"
  | "background"
  | "foreground"
  | "grayForeground"
  | "gray"
  | "grayBackground"
  | "error"
  | "success"
  | "warning";

export type InfoType =
  | "user"
  | "comment"
  | "like"
  | "dislike"
  | "date"
  | "duration"
  | "email"
  | "phone"
  | "education"
  | "bio"
  | "course";

export type NoDataProps = {
  title?: string;
  description?: string;
  className?: string;
};

export type ErrorViewProps = {
  code?: string;
  title?: string;
  description?: string;
  onRetry?: () => void;
  homeLink?: string;
  className?: string;
};

export type InputErrorProps = {
  error?: string;
  className?: string;
};

export type PaginationProps = {
  dataLength: number;
  className?: string;
};
