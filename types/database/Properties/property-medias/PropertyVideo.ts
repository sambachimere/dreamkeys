import { RoomType } from '../RoomType';
import { VideoOrigin } from './VideoOrigin';

export type PropertyVideo = {
  video_filepath: string;
  description: string;
  origin: `${VideoOrigin}`;
  type: RoomType;
};
