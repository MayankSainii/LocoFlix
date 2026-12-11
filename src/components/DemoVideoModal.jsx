import { useRef } from 'react';

export default function DemoVideoModal() {
  const dialog = useRef(null);
  const video = useRef(null);

  function stopPlayback() {
    video.current.pause();
    video.current.currentTime = 0;
  }

  return (
    <dialog id="demoVideoModal" ref={dialog} aria-labelledby="demoVideoTitle" onClose={stopPlayback}>
      <div className="demo-video-header">
        <h2 id="demoVideoTitle">LocoFlix Demo</h2>
        <button type="button" aria-label="Close demo video" onClick={() => dialog.current.close()}>
          ×
        </button>
      </div>
      <video ref={video} controls playsInline preload="none" src={`${import.meta.env.BASE_URL}locoflix-demo.mp4`}>
        Your browser does not support embedded video.
      </video>
    </dialog>
  );
}
