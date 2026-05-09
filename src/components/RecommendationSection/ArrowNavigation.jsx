import {ChevronLeft, ChevronRight} from "lucide-react";
const ArrowButton = ({onClick, children}) => {
  return (
    <button
      onClick={onClick}
      className="p-2 border border-blue-500 text-blue-500 rounded-full transition hover:text-white hover:bg-blue-400 cursor-pointer"
    >
      {children}
    </button>
  );
};
function ArrowNavigation({prev, next}) {
  return (
    <div className="flex justify-center gap-6 mb-16">
      <ArrowButton onClick={prev}>
        <ChevronLeft size={20} />
      </ArrowButton>
      <ArrowButton onClick={next}>
        <ChevronRight size={20} />
      </ArrowButton>
    </div>
  );
}

export default ArrowNavigation;
