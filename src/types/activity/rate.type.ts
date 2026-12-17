import { DocumentName } from "./comment.type";

export type RateProps = {
  documentID: string;
  documentName: DocumentName;
  className?: string;
};

export type ScoreProps = { score: number; className?: string };
