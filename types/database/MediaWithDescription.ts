export type MediaWithDescription = {
  filepath: string;
  description: string;
};

export type MediaWithDescriptionAndFile = MediaWithDescription & { file: File };
