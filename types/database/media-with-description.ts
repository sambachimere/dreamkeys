export type MediaWithDescription = {
  filepath: string;
  description: string;
};

export type MediaWithDescriptionAndStatus = {
  filepath: string;
  description: string;
  status: boolean;
};

export type MediaWithDescriptionAndFile = MediaWithDescription & { file: File };
