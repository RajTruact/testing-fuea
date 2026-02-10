// components/VideoHero.tsx
import React from 'react';

const VideoHero = () => {
  return (
    <div className="relative w-full h-[520px] overflow-hidden rounded-3xl">
      <div className="absolute inset-0 w-full h-full">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://publicbucket-development.zohostratus.in/Videos/video.mp4?poster"
        >
          <source
            src="https://publicbucket-development.zohostratus.in/Videos/video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-transparent backdrop-blur-[2px]"></div>

        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/80 via-brand-500/60 to-transparent"></div>
        
        <div className="absolute inset-0 bg-gradient-to-l from-brand-600/10 via-transparent to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-1 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text5xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg">
            Welcome to IITK Alumni Portal
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed font-medium drop-shadow-md">
            Reconnect, Engage, and Contribute to the Legacy of Excellence
          </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-600/40 to-transparent"></div>
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-brand-500/40 to-transparent"></div>
    </div>
  );
};

export default VideoHero;