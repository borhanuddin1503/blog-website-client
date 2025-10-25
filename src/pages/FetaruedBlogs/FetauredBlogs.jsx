import React, { useEffect, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import axios from 'axios';

const FeaturedBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    axios.get('http://localhost:3000/allblogs')
      .then(res => {
        const sortedBlogs = res.data
          .map(blog => ({
            ...blog,
            wordCount: blog.longDescription?.split(' ').length || 0,
          }))
          .sort((a, b) => b.wordCount - a.wordCount)
          .slice(0, 10);
        setBlogs(sortedBlogs);
      })
      .finally(() => setLoading(false))
  }, []);

  const columns = [
    {
      header: 'Title',
      accessorKey: 'title',
    },
    {
      header: 'Word Count',
      accessorKey: 'wordCount',
    },
    {
      header: 'Category',
      accessorKey: 'select',
    },
  ];

  const table = useReactTable({
    data: blogs,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (loading) {
    return <div className='w-full h-screen flex place-content-center'><span className="loading loading-spinner text-warning"></span></div>
  }

  return (
    <div className="p-5 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-4">Top 10 Featured Blogs</h2>
      <table className="table-auto w-full border border-gray-300">
        <thead className="bg-primary-color text-white">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => {
                const isSorted = header.column.getIsSorted();
                return (
                  <th
                    key={header.id}
                    className="px-4 py-2 cursor-pointer text-left"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {isSorted === 'asc' ? ' 🔼' : isSorted === 'desc' ? ' 🔽' : ''}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="border-t">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="px-4 py-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeaturedBlogs;
