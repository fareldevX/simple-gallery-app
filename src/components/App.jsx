import { useState } from "react";
import "../css/App.css";

const Gallery = () => {
  const [index, setIndex] = useState(0);

  const images = [
    { id: 1, url: "https://picsum.photos/300?random=1" },
    { id: 2, url: "https://picsum.photos/300?random=2" },
    { id: 3, url: "https://picsum.photos/300?random=3" },
  ];

  const handleNext = () => {
    if (index < images.length - 1) {
      setIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
    }
  };

  const image = images[index];

  return (
    <div className="container">
      <h1>
        Simple <span>Gallery</span>
      </h1>

      <div className="gallery">
        <img src={image.url} alt={image.id} />

        <div className="container-dot">
          {images.map((image, i) => (
            <div
              key={image.id}
              className={index === i ? "dot-active" : "dot"}
            ></div>
          ))}
        </div>

        <p>
          {index + 1} of {images.length}
        </p>

        <div className="controls">
          <button
            onClick={handleNext}
            className={index !== images.length - 1 ? "btn-next" : ""}
            disabled={index === images.length - 1}
          >
            Next
          </button>
          <button
            onClick={handlePrev}
            className={index !== 0 ? "btn-prev" : ""}
            disabled={index === 0}
          >
            Prev
          </button>
        </div>
      </div>

      <p>By: RelDevX</p>
    </div>
  );
};

export default Gallery;
