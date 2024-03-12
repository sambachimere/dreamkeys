'use client';

import dynamic from 'next/dynamic';
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

export function GuidedTourVideo() {
  return (
    <ReactPlayer
      url="/videos/guided-tour.mp4"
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
