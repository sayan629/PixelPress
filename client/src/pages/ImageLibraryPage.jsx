import { useState, useEffect } from 'react';
import { Trash2, Download, FolderOpen, Search, LayoutGrid, List } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { Card, Badge } from '../components/ui';
import api from '../api/axios';

export default function ImageLibraryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    api.get('/images')
      .then((res) => setImages(res.data.images || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = images.filter((img) => {
    const matchesSearch = img.originalFilename.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || img.processingType === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleDelete = async (id) => {
    if (window.confirm('Delete this image from your library?')) {
      await api.delete(`/images/${id}`).catch(() => {});
      setImages((prev) => prev.filter((img) => img._id !== id));
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#F8FAFC] sm:text-3xl">My Images</h1>
            <p className="mt-1 text-sm text-[#A1A1AA]">Manage, search, and download your processed images.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`rounded-lg p-2 ${viewMode === 'grid' ? 'bg-[#8B5CF6]/20 text-[#A78BFA]' : 'text-[#A1A1AA]'}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`rounded-lg p-2 ${viewMode === 'list' ? 'bg-[#8B5CF6]/20 text-[#A78BFA]' : 'text-[#A1A1AA]'}`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute top-3 left-3.5 h-4 w-4 text-[#A1A1AA]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by filename..."
              className="w-full rounded-xl border border-[#29293A] bg-[#171725] py-2.5 pr-4 pl-10 text-sm text-[#F8FAFC] placeholder-[#5E5D69] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-[#29293A] bg-[#171725] px-4 py-2.5 text-sm text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none"
          >
            <option value="all">All Types</option>
            <option value="background-remove">Background Removed</option>
            <option value="resize">Resized</option>
            <option value="compress">Compressed</option>
            <option value="filter">Filtered</option>
            <option value="convert">Converted</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <Card className="flex flex-col items-center justify-center border-dashed py-16 text-center">
            <FolderOpen className="h-10 w-10 text-[#5E5D69]" />
            <p className="mt-3 text-sm text-[#A1A1AA]">No matching images found in your library.</p>
          </Card>
        ) : viewMode === 'grid' ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((img) => (
              <Card key={img._id} className="overflow-hidden p-0">
                <img src={img.processedImageUrl || img.originalImageUrl || img.url} alt={img.originalFilename} className="h-48 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-[#F8FAFC]">{img.originalFilename}</p>
                    <Badge variant="neutral">{img.fileFormat.toUpperCase()}</Badge>
                  </div>
                  <p className="mt-1 text-xs capitalize text-[#A78BFA]">
                    {img.processingType.replace('-', ' ')} • {img.createdAt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <a
                      href={img.processedImageUrl || img.originalImageUrl || img.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E1E30] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:bg-[#29293A]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </a>
                    <button
                      onClick={() => handleDelete(img._id)}
                      className="rounded-lg p-1.5 text-[#A1A1AA] hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
                      title="Delete image"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="divide-y divide-[#29293A] p-0">
            {filtered.map((img) => (
              <div key={img._id} className="flex items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={img.url} alt={img.originalFilename} className="h-12 w-12 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F8FAFC]">{img.originalFilename}</p>
                    <p className="text-xs capitalize text-[#A1A1AA]">
                      {img.processingType.replace('-', ' ')} • {img.createdAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={img.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-[#1E1E30] p-2 text-[#F8FAFC] hover:bg-[#29293A]"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                  <button
                    onClick={() => handleDelete(img._id)}
                    className="rounded-lg p-2 text-[#A1A1AA] hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
