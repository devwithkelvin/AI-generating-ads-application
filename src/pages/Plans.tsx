import Pricing from "../components/Pricing";

function Plans() {
  return (
    <div className="max-sm:py-10 sm:pt-20">
      <Pricing />

      <p className="text-center text-gray-400 max-w-md text-sm my-14 mx-auto px-12">
        Create a stunning image for just
        <span className="text-indigo-400 font-meduim">5 credits</span> and
        generate impresive video for just{" "}
        <span className="text-indigo-400 font-meduim">10 credits</span>
      </p>
    </div>
  );
}

export default Plans;
