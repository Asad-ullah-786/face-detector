import React from "react";
import "./FaceRecognition.css";

const FaceRecognition = ({ imageUrl, box }) => {
  return (
    <div className="center ma">
      <div className="image-container mt2" style={{ position: "relative" }}>
        <img
          id="inputimage"
          alt=""
          src={imageUrl}
          width="500px"
          height="auto"
        />
        {box && box.width && box.height && (
          <div
            className="bounding-box"
            style={{
              top: box.topRow,
              left: box.leftCol,
              width: box.width,
              height: box.height,
            }}
          ></div>
        )}
      </div>
    </div>
  );
};

export default FaceRecognition;
