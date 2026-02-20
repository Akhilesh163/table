import { useState } from "react";
import type { Artwork } from "../types/artwork";
import { Bounce, toast, ToastContainer } from "react-toastify/unstyled";

     interface Props {
     data: Artwork[];
       selectedIds: number[];
   setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>; }

                    const CustomSelectPanel = ({data,selectedIds,setSelectedIds,}: Props) => {
  const [count, setCount] = useState<number>(1);

  
    const handleFocus = () => {
   
           if (count === 1) {
             setCount(0); }
  };

const handleSelect = () => {
     const safeCount = Math.max(1, count);
      if (safeCount > data.length) {
    // toast(`Only ${data.length} rows are available`, {
    //   position: "top-center",
    //   autoClose: 5000,
    //   hideProgressBar: false,
    //   closeOnClick: false,
    //   pauseOnHover: true,
    //   draggable: true,
    //   progress: undefined,
    //   theme: "light",
    //   transition: Bounce,
    // });
   
        alert(`Only ${data.length} rows available, cannot select ${safeCount}.`);
    return;
  }

           const rowsToSelect = data.slice(0, safeCount);
        const idsToSelect = rowsToSelect.map((row) => row.id);
            const merged = Array.from(new Set([...selectedIds, ...idsToSelect]));
                 setSelectedIds(merged);
};

             return (
          <div className="mx-4 ml-6 mt-3 flex items-center gap-5" style={{ marginBottom: "1rem" }}>
           <ToastContainer
           position="top-center"
          autoClose={5000}
      hideProgressBar={false}
       newestOnTop={false}
       closeOnClick={false}
          rtl={false}
      pauseOnFocusLoss
       draggable
         pauseOnHover
       theme="light"
      transition={Bounce}
      />
         <input className="py-2 px-3 border border-gray-300 rounded" type="number" min={1} value={count} onFocus={handleFocus} onChange={(e) => {
              const str = e.target.value;
             if (str === "") {
      setCount(0);
            return;}
          const val = Number(str); setCount(val < 1 ? 1 : val);}} placeholder="Enter number of rows"/>

      <button className="" onClick={handleSelect} disabled={count < 1}>Select N Rows</button>
      {/* <button   onClick={handleSelect} disabled={count < 1} className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-base group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
<span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
Select N Rows
</span>
</button> */}</div>
  );
};

export default CustomSelectPanel;