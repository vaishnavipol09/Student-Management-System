const Pagination = ({
  page,
  totalPages,
  setPage,
}) => {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-6">

      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
      >
        Previous
      </button>

      {pages.map((num) => (
        <button
          key={num}
          onClick={() => setPage(num)}
          className={`px-4 py-2 rounded ${
            page === num
              ? "bg-indigo-600 text-white"
              : "bg-white border"
          }`}
        >
          {num}
        </button>
      ))}

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;