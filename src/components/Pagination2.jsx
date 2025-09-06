import React from "react";

function Pagination2({ totalList, postPerPage, setCurrentPage }) {
  let pages = [];

  for (let i = 1; i <= Math.ceil(totalList / postPerPage); i++) {
    pages.push(i);
  }
  return (
    <div>
      <div>
        {pages.map((page, index) => {
          return (
            <button
              key={index}
              onClick={() => setCurrentPage(page)}
              className=" border w-7 h-7  mx-2 hover:bg-gray-300"
            >
              {page}
            </button>
          );
        })}
      </div>
      <button>Next</button>
      <button>Previous</button>
    </div>
  );
}

export default Pagination2;
