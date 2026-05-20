import { useState } from "react";
import Content from "./components/Content.jsx";
import Navbar from "./components/Navbar.jsx";

const App = () => {
  const [isYes, setIsYes] = useState(false);
  const [isNo, setIsNo] = useState(false);

  return (
    <div className="h-screen w-full sm:p-20 bg-black">
      <div className="relative h-full flex flex-col items-center p-6 bg-gray-900">
        <div className="w-full flex items-center justify-center">
          {isNo ? (
            <h2 className="sm:text-2xl text-xl text-white flex flex-col items-center justify-center gap-3">
              <p>
                Kiyu Baby ??{" "}
                <span className="animate-pulse transition-all duration-300">
                  💔
                </span>
              </p>
              <p>Sach me bolo na kutti pyar karte ho na ? ha ha batau !</p>
            </h2>
          ) : isYes ? (
            <h2 className="text-xl text-white ">
              <p>
                Yes I Knew it , Awww I Love You Too Baby{" "}
                <span className="animate-pulse transition-all duration-300">
                  💖!!
                </span>
              </p>
              <p className="mt-4">Mujhe pata tha tum mere bina nahi rehe paoge !</p>
            </h2>
          ) : (
            <h2 className="sm:text-2xl text-xl text-white ">
              Kya tum mujhse pyar karte ho kutti ??{" "}
              <span className="animate-pulse transition-all duration-300">
                💖
              </span>
            </h2>
          )}
        </div>
        <Content
          setIsYes={setIsYes}
          setIsNo={setIsNo}
          isNo={isNo}
          isYes={isYes}
        />
        <Navbar />
      </div>
    </div>
  );
};

export default App;
