import React, { useEffect, useRef } from 'react';

const ImageSequence = ({ className, style, folder = "Comp 3", prefix = "comp4", frameCount = 123 }) => {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);

  useEffect(() => {
    const images = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameIndex = i.toString().padStart(5, '0');
      img.src = `/${folder}/${prefix}_${frameIndex}.png`;
      images.push(img);
    }
    imagesRef.current = images;

    let frame = 0;
    let animationId;
    let lastTime = 0;
    const fps = 30; // 30 frames per second
    const interval = 1000 / fps;

    const render = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      const deltaTime = timestamp - lastTime;

      if (deltaTime >= interval) {
        lastTime = timestamp - (deltaTime % interval);
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          const currentImg = imagesRef.current[frame];
          
          if (currentImg && currentImg.complete) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(currentImg, 0, 0, canvas.width, canvas.height);
          }
        }
        frame = (frame + 1) % frameCount;
      }
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      width={1920} 
      height={1080} 
      className={className}
      style={style}
    />
  );
};

export default ImageSequence;
