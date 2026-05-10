import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import ErrorState from "../components/ErrorState.jsx";
import ExpertCard from "../components/ExpertCard.jsx";
import LoadingState from "../components/LoadingState.jsx";
import Pagination from "../components/Pagination.jsx";
import api from "../services/api.js";
import { getDemoExperts } from "../services/demoStore.js";

const ExpertListPage = () => {
  const [experts, setExperts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchExperts = async (page = 1) => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/experts", {
        params: {
          page,
          limit: 6,
          search: search.trim() || undefined,
          category: category || undefined
        }
      });
      setExperts(data.experts);
      setCategories(data.categories);
      setPagination(data.pagination);
    } catch (err) {
      const data = getDemoExperts({ page, limit: 6, search, category });
      setExperts(data.experts);
      setCategories(data.categories);
      setPagination(data.pagination);
      setError("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handle = setTimeout(() => {
      fetchExperts(1);
    }, 300);

    return () => clearTimeout(handle);
  }, [search, category]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
            Real-time expert booking
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
            Find the right expert session
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Search by name, filter by category, and book an available session instantly.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[minmax(220px,1fr)_200px] lg:w-[520px]">
          <label className="relative">
            <span className="sr-only">Search experts by name</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search experts"
              className="focus-ring h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm"
            />
          </label>
          <label>
            <span className="sr-only">Filter by category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="focus-ring h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {loading && <LoadingState label="Loading experts..." />}
      {!loading && error && <ErrorState message={error} onRetry={() => fetchExperts(pagination.page)} />}
      {!loading && !error && (
        <>
          {experts.length === 0 ? (
            <div className="rounded-md border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-soft">
              No experts matched your search.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {experts.map((expert) => (
                <ExpertCard key={expert._id} expert={expert} />
              ))}
            </div>
          )}
          <Pagination
            page={pagination.page}
            pages={pagination.pages}
            onPageChange={(nextPage) => fetchExperts(nextPage)}
          />
        </>
      )}
    </div>
  );
};

export default ExpertListPage;
