import useGif from "../hooks/useGif";
import Spinner from "./Spinner";


const Random = () => {
  // const [gif, setGif] = useState("");
  // const [loading, setLoading] = useState(false);

  // async function fetchData() {
  //   setLoading(true)
  //   const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;

  //   const { data } = await axios.get(url);
  //   const imageSource = data.data.images.downsized_large.url;
  //   setGif(imageSource);
  //   console.log(imageSource);
  //   setLoading(false);
  // }

  // useEffect(() => {
  //   fetchData();
  // }, []);

  const { gif, loading, fetchData } = useGif();

  return (
     <div className="w-[600px] min-h-[450px] bg-green-500 rounded-lg border border-black flex flex-col items-center gap-y-5 px-4">
      <h1 className="text-3xl uppercase underline font-bold mt-[15px]">A Random Gif</h1>
      {loading ? <Spinner /> : <img src={gif} alt="random gif" 
      className="w-full h-[260px] object-cover rounded-md"/>}
      <button
        onClick={() => fetchData()}
        className="w-10/12 bg-red-600 text-xl py-2 rounded-lg font-bold "
      >
        Generate
      </button>
    </div>
  );
};

export default Random;
