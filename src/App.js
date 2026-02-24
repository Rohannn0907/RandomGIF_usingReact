import Random from "./components/Random";
import Tag from "./components/Tag";

export default function App() {
  return (
    <div className="w-full h-screen flex flex-col background relative items-center overflow-x-hidden">
      <h1 className="bg-white rounded-lg uppercase w-11/12 text-center mt-[40px] ml-[15px] py-2 px-10 text-4xl font-bold ">
        Random Gifs
      </h1>
      <div className="min-h-screen bg-blue-200 flex flex-col items-center gap-6 p-6">
        <Random />
        <Tag />
      </div>
    </div>
  );
}
