import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePokemonPage } from '../hooks/use-pokemon-page';
import { PokemonListHeader } from '../components/pokemon-list-header';
import { PokemonTable } from '../components/pokemon-table';
import type { PokemonSortKey } from '../components/pokemon-table';

const PAGE_SIZE_OPTIONS = [5, 10];

export function PokemonListPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [sortKey, setSortKey] = useState<PokemonSortKey>('hp');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const navigate = useNavigate();

  const { items, stats, isLoading, error, totalCount } = usePokemonPage(
    page,
    pageSize,
  );

  const sortedItems = [...items].sort((a, b) => {
    const aValue = sortKey === 'baseXp' ? a.baseXp : a[sortKey];
    const bValue = sortKey === 'baseXp' ? b.baseXp : b[sortKey];
    const factor = sortDirection === 'asc' ? 1 : -1;
    return (aValue - bValue) * factor;
  });

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const handleChangeSort = (key: PokemonSortKey) => {
    if (key === sortKey) {
      setSortDirection((direction) =>
        direction === 'asc' ? 'desc' : 'asc',
      );
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const handleRowClick = (name: string) => {
    navigate(`/pokemon/${name}`);
  };

  const handlePreviousPage = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const handleNextPage = () => {
    setPage((current) => Math.min(totalPages, current + 1));
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const layoutClasses =
    'mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-8';
  const cardClasses = 'px-6 pb-6';

  return (
    <div className={layoutClasses}>
      <header>
        <h1 className="px-6 pt-6 text-3xl font-semibold text-gray-900">
          Pokémon Collection
        </h1>
      </header>

      <div className={cardClasses}>
        <PokemonListHeader stats={stats} />

        {isLoading && <p className="mt-4 text-gray-600">Loading Pokémon…</p>}
        {error && (
          <p className="mt-4 text-sm text-red-600">
            Something went wrong while loading Pokémon.
          </p>
        )}

        {!isLoading && !error && (
          <>
            <PokemonTable
              items={sortedItems}
              sortKey={sortKey}
              sortDirection={sortDirection}
              onChangeSort={handleChangeSort}
              onRowClick={handleRowClick}
            />

            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm">
                <span>Rows per page:</span>
                <select
                  value={pageSize}
                  onChange={(event) =>
                    handlePageSizeChange(Number(event.target.value))
                  }
                  className="rounded border border-gray-300 px-2 py-1 text-sm"
                >
                  {PAGE_SIZE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <button
                  type="button"
                  onClick={handlePreviousPage}
                  disabled={page === 1}
                  className="rounded border border-gray-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={page === totalPages}
                  className="rounded border border-gray-300 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

