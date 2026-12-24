import { DocumentName, ReactionType } from "@/types";

export type AddDocumentProps = {
  documentName: DocumentName;
  documentID: string;
};

export type AddReactionFormProps = {
  initialLike?: ReactionType;
  likeCount?: number;
  dislikeCount?: number;
  documentName: DocumentName | "COMMENT";
  documentID: string;
  likeClassName?: string;
  dislikeClassName?: string;
};

export type RateFormProps = {
  initialScore?: number;
  documentName: DocumentName;
  documentID: string;
  className?: string;
};

export type UpdateProfileFormProps = {
  defaultValue: {
    username: string;
    email?: string;
    phone?: string;
    bio?: string;
    education?: string;
    image?: string;
    imagePublicID?: string;
  };
  userID: string;
};

export type UploadProfileFormProps = {
  defaultValue: {
    image?: string;
    imagePublicID?: string;
  };
  userID: string;
};