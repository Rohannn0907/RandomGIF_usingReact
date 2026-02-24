import React, { useState } from "react";
import useGif from "../hooks/useGif";
import Spinner from "./Spinner";


const Tag = () => {
  const [tag, setTag] = useState("Dog");
  const { gif, loading, fetchData } = useGif(tag);


  return (
   <div className="w-[600px] min-h-[500px] bg-blue-500 rounded-lg border border-black flex flex-col items-center gap-y-5 px-4">
      <h1 className="text-3xl uppercase underline font-bold mt-[15px]">Random {tag} Gif</h1>
      {
        loading ? (<Spinner />) : (<img src= {gif} alt="gif"  
        className="w-full h-[260px] object-cover rounded-md"/>)
      }

      <input type="text" className="w-10/12 text-lg py-2 rounded-lg mb-[3px] text-center"
       onChange={(event) => setTag(event.target.value)} value={tag} />

      <button
        onClick={() => fetchData(tag)}
        className="w-10/12 bg-red-600 text-xl py-2 rounded-lg font-bold "
      >
        Generate
      </button>
    </div>
  );
};


export default Tag;
