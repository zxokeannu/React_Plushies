export function WebVideo() {
  return (
    <div className="container p-5">
      
      <video 
        width="100%" 
        controls 
        autoPlay 
        loop     
        playsInline 
      >
        <source src="/videos/rickroll.mp4" type="video/mp4" />
        Ваш браузер не поддерживает тег video.
      </video>

    </div>
  );
}