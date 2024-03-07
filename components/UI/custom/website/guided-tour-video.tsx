import ReactPlayer from 'react-player';

export function GuidedTourVideo() {
  return (
    <ReactPlayer
      url="/website/guided-tour.mp4"
      playing={true}
      controls={false}
      loop={true}
      muted={true}
      playsinline={true}
      width={'100%'}
      height={'100%'}
    />
  );
}
