import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const ExpertCard = ({ expert }) => {
  return (
    <article className="flex h-full flex-col rounded-md border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-950">{expert.name}</h2>
          <p className="mt-1 text-sm font-medium text-brand-700">{expert.category}</p>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
          <Star size={15} fill="currentColor" />
          {expert.rating.toFixed(1)}
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">{expert.experience}+ years experience</p>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{expert.bio}</p>
      <Link
        to={`/experts/${expert._id}`}
        className="focus-ring mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
      >
        View Details
        <ArrowRight size={16} />
      </Link>
    </article>
  );
};

export default ExpertCard;
