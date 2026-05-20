import { useState } from "react";
import { showConfetti } from "../utils/confetti";

const Content = ({ isNo, isYes, setIsYes, setIsNo }) => {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const moveButton = () => {
    const randomX = Math.floor(Math.random() * 350) - 125;
    const randomY = Math.floor(Math.random() * 300) - 100;

    setPosition({
      x: randomX,
      y: randomY,
    });
  };

  return (
    <div className="w-full h-[85%] flex flex-col items-center justify-center rounded-lg">
      <div className="h-[60%] w-full flex items-center justify-center rounded-lg">
        {isNo ? (
          <img src="./angry_cat.gif" className="h-full w-full object-contain" />
        ) : isYes ? (
          <img src="./love_cat.gif" className="h-full w-full object-contain" />
        ) : (
          <img src="./content_1.gif" className="h-full w-full object-contain" />
        )}
      </div>
      {/* for button yes and no */}
      {isYes ? (
        <div className="w-full p-4 mt-9 flex items-center justify-center gap-8 text-lg font-bold text-gray-200">
          Itti Khusi mujhe aj tak nahi hui 😥
        </div>
      ) : (
        <div className="w-full p-4 mt-9 flex items-center justify-center gap-8">
          {isYes ? (
            ""
          ) : (
            <button
              onClick={() => {
                setIsYes(true);
                setIsNo(false);
                showConfetti();
              }}
              className="px-8 py-1.5 text-white bg-linear-to-br from-purple-600 to-blue-500 rounded-md cursor-pointer"
            >
              Yes
            </button>
          )}
          {isNo ? (
            <button
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
              }}
              onMouseEnter={moveButton}
              onTouchStart={(e) => {
                e.preventDefault();
                moveButton();
              }}
              className="px-8 gap-9 absolute right-2 py-1.5 text-white bg-linear-to-br from-red-500 to-purple-500 rounded-md cursor-pointer"
            >
              No
            </button>
          ) : isYes ? (
            ""
          ) : (
            <button
              onClick={() => {
                setIsNo(true);
                setIsYes(false);
              }}
              className="px-8 py-1.5 text-white bg-linear-to-br from-red-500 to-purple-500 rounded-md cursor-pointer"
            >
              No
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Content;
