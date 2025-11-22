// import React from "react";
// import { useDashboard } from "../context/DashboardContext";

// export default function PaginationSection() {
//   const { currentPage, setCurrentPage, totalPages } = useDashboard();

//   if (!totalPages || totalPages <= 1) return null;

//   const goto = (p) => {
//     const page = Math.max(1, Math.min(totalPages, p));
//     setCurrentPage(page);
//   };

//   return (
//     <div className="pagination-section" role="navigation" aria-label="Pagination">
//       <button className="btn" onClick={() => goto(1)} disabled={currentPage === 1}>
//         « First
//       </button>
//       <button className="btn" onClick={() => goto(currentPage - 1)} disabled={currentPage === 1}>
//         ‹ Prev
//       </button>

//       <div className="page-info">
//         Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
//       </div>

//       <button className="btn" onClick={() => goto(currentPage + 1)} disabled={currentPage === totalPages}>
//         Next ›
//       </button>
//       <button className="btn" onClick={() => goto(totalPages)} disabled={currentPage === totalPages}>
//         Last »
//       </button>
//     </div>
//   );
// }


export default function PaginationSection() {
  return (
    <div className="pagination">
      <button>Prev</button>
      <span>1</span>
      <button>Next</button>
    </div>
  );
}
