const FilterTabs = ({ opcoes, ativo, onChange }) => (
  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
    {opcoes.map((op) => (
      <button
        key={op.id}
        onClick={() => onChange(op.id)}
        className={`px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all min-h-[44px] ${
          ativo === op.id
            ? 'bg-[#2D6A4F] text-white shadow-sm'
            : 'bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#2D6A4F]/40'
        }`}
      >
        {op.label}
      </button>
    ))}
  </div>
);

export default FilterTabs;
