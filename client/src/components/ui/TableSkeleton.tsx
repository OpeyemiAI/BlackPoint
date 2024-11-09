const TableSkeleton = () => {
  return (
    <tr className="rounded-md border-b bg-background *:h-14">
      <td className="flex animate-pulse items-center gap-2 p-3 uppercase">
        <span className="inline-block size-8 rounded-full bg-accent-foreground"></span>
        <span className="h-4 flex-1 rounded bg-accent-foreground"></span>
      </td>
      <td className="animate-pulse p-3">
        <span className="inline-block h-4 w-full rounded bg-accent-foreground" />
      </td>
      <td className="animate-pulse p-3">
        <span className="inline-block h-4 w-full rounded bg-accent-foreground" />
      </td>
      <td className="animate-pulse p-3">
        <span className="inline-block h-4 w-full rounded bg-accent-foreground" />
      </td>
      <td className="animate-pulse p-3">
        <span className="inline-block h-4 w-full rounded bg-accent-foreground" />
      </td>
      <td className="animate-pulse p-3">
        <span className="inline-block h-4 w-full rounded bg-accent-foreground" />
      </td>
    </tr>
  );
};

export default TableSkeleton;
