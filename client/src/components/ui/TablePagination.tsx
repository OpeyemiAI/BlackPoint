import { ArrowRight } from '@/assets/svg';
import Button from './Button';

interface ITablePagnation {
  currentPage: number;
  itemsPerPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
  totalItems: number;
}

const TablePagination: React.FC<ITablePagnation> = ({
  currentPage,
  itemsPerPage,
  setCurrentPage,
  totalPages,
  totalItems,
}) => {
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  return (
    <div className="mt-4 flex items-center justify-between text-sm">
      <p className="">
        Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
        <span className="font-medium">{Math.min(indexOfLastItem, totalItems)}</span> of{' '}
        <span className="font-medium">{totalItems}</span> results
      </p>

      <nav className="flex-center space-x-2">
        <Button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="!border-none !bg-transparent !p-0 !text-foreground"
          aria-label="Previous page"
        >
          <ArrowRight className="h-5 w-5 rotate-180" />
        </Button>
        {Array.from({
          length: totalPages,
        }).map((_, index) => (
          <Button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`${currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}
          >
            {index + 1}
          </Button>
        ))}
        <Button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="!border-none !bg-transparent !p-0 !text-foreground"
          aria-label="Next page"
        >
          <ArrowRight className="h-5 w-5" />
        </Button>
      </nav>
    </div>
  );
};

export default TablePagination;
