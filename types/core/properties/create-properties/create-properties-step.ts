export type CreatePropertyStep = {
  title: string;
  path?: string;
  children?: CreatePropertyStep[];
};
