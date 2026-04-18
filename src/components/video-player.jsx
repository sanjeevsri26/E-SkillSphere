import { useRef } from "react";

function VideoPlayer({ url, onEnded }) {
  const videoRef = useRef(null);

  return (
    <div className="w-full">
      <video
        ref={videoRef}
        src={url}
        controls
        className="w-full rounded-lg"
        onEnded={onEnded}   // ✅ IMPORTANT FIX
      />
    </div>
  );
}

export default VideoPlayer;