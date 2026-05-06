import { useState, useRef, useCallback, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { productsData, AdminProduct, ProductStatus, ProductActiveStatus } from '@/data/adminData';
import {
  Search, Plus, Pencil, Trash2, Package, Upload, Link as LinkIcon,
  X, ImageIcon, LayoutGrid, List, Eye, ZoomIn
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const STATUS_STYLES: Record<ProductStatus, string> = {
  in_stock: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  low_stock: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  out_of_stock: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

const STATUS_LABELS: Record<ProductStatus, string> = {
  in_stock: 'In Stock',
  low_stock: 'Low Stock',
  out_of_stock: 'Out of Stock',
};

const CATEGORIES = [
  'Wires & Cables', 'Industrial Wires', 'House Wires', 'Electric Cables',
  'Armoured Cables', 'Cable Tray', 'Cable Glands', 'Fault Locators',
  'Aluminum Cables', 'Copper Armoured', 'LT & HT Power', 'MS Conduit',
  'GI Pipes',
];
const STORAGE_KEY = 'cablesale_products';
const DATA_VERSION_KEY = 'cablesale_products_version';
const CURRENT_VERSION = '2';

type ModalMode = 'add' | 'edit' | null;
type ImageTab = 'upload' | 'url';
type ViewMode = 'table' | 'gallery';

const emptyForm = {
  name: '', description: '', sku: '', category: 'Wires & Cables', price: '', stock: '', icon: '⚡',
  imageUrl: '', imageTab: 'upload' as ImageTab, urlInput: '', activeStatus: 'active' as ProductActiveStatus,
};

const loadProducts = (): AdminProduct[] => {
  try {
    const version = localStorage.getItem(DATA_VERSION_KEY);
    if (version !== CURRENT_VERSION) {
      localStorage.setItem(DATA_VERSION_KEY, CURRENT_VERSION);
      localStorage.removeItem(STORAGE_KEY);
      return productsData;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : productsData;
  } catch { return productsData; }
};

const saveProducts = (products: AdminProduct[]) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(products)); }
  catch { toast.error('Storage limit reached. Try using image URLs instead of uploads.'); }
};

function ProductImage({ product, size = 'sm' }: { product: AdminProduct; size?: 'sm' | 'lg' }) {
  const [err, setErr] = useState(false);
  const dim = size === 'sm' ? 'w-10 h-10' : 'w-full h-full';
  if (product.imageUrl && !err) {
    return <img src={product.imageUrl} alt={product.name} className={cn(dim, 'object-cover rounded-lg')} onError={() => setErr(true)} />;
  }
  return (
    <div className={cn(dim, 'rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xl flex-shrink-0')}>
      {product.icon}
    </div>
  );
}

export default function AdminProducts() {
  const [products, setProducts] = useState<AdminProduct[]>(loadProducts);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [modal, setModal] = useState<ModalMode>(null);
  const [selected, setSelected] = useState<AdminProduct | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [previewProduct, setPreviewProduct] = useState<AdminProduct | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { saveProducts(products); }, [products]);

  const filtered = products.filter(p => {
    const q = search.toLowerCase();
    return (p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) &&
      (catFilter === 'all' || p.category === catFilter);
  });

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) { toast.error('Please select an image file.'); return; }
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB. Use a URL instead.'); return; }
    const reader = new FileReader();
    reader.onload = ev => { setForm(f => ({ ...f, imageUrl: ev.target?.result as string })); toast.success('Image loaded.'); };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, []);

  const handleUrlLoad = () => {
    if (!form.urlInput.trim()) { toast.error('Please enter an image URL.'); return; }
    const url = form.urlInput.trim();
    const img = new Image();
    img.onload = () => { setForm(f => ({ ...f, imageUrl: url })); toast.success('Image URL loaded.'); };
    img.onerror = () => toast.error('Could not load image from that URL.');
    img.src = url;
  };

  const openAdd = () => { setForm(emptyForm); setSelected(null); setModal('add'); };

  const openEdit = (p: AdminProduct) => {
    setForm({
      name: p.name, description: p.description || '', sku: p.sku, category: p.category,
      price: String(p.price), stock: String(p.stock), icon: p.icon,
      imageUrl: p.imageUrl || '', imageTab: 'upload', urlInput: p.imageUrl?.startsWith('http') ? p.imageUrl : '',
      activeStatus: p.activeStatus,
    });
    setSelected(p);
    setModal('edit');
  };

  const handleSave = () => {
    if (!form.name || !form.sku || !form.price || !form.stock) {
      toast.error('Name, SKU, price and stock are required.');
      return;
    }
    const stock = parseInt(form.stock);
    const status: ProductStatus = stock === 0 ? 'out_of_stock' : stock < 50 ? 'low_stock' : 'in_stock';

    if (modal === 'add') {
      const newProduct: AdminProduct = {
        id: `P${String(Date.now()).slice(-4)}`,
        name: form.name, description: form.description, sku: form.sku, category: form.category,
        price: parseFloat(form.price), stock, status, icon: form.icon,
        imageUrl: form.imageUrl || undefined, activeStatus: form.activeStatus,
      };
      setProducts(prev => [newProduct, ...prev]);
      toast.success(`"${form.name}" added.`);
    } else if (modal === 'edit' && selected) {
      setProducts(prev => prev.map(p => p.id === selected.id
        ? { ...p, name: form.name, description: form.description, sku: form.sku, category: form.category, price: parseFloat(form.price), stock, status, icon: form.icon, imageUrl: form.imageUrl || undefined, activeStatus: form.activeStatus }
        : p
      ));
      toast.success(`"${form.name}" updated.`);
    }
    setModal(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setProducts(prev => prev.filter(p => p.id !== deleteTarget.id));
    toast.success(`"${deleteTarget.name}" deleted.`);
    setDeleteTarget(null);
  };

  const summary = {
    total: products.length,
    active: products.filter(p => p.activeStatus === 'active').length,
    inStock: products.filter(p => p.status === 'in_stock').length,
    lowStock: products.filter(p => p.status === 'low_stock').length,
    outOfStock: products.filter(p => p.status === 'out_of_stock').length,
  };

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Products</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {summary.total} products · {summary.active} active · {summary.inStock} in stock
            </p>
          </div>
          <Button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
            <Plus className="w-4 h-4" /> Add Product
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total', value: summary.total, color: 'text-gray-900 dark:text-white', bg: 'bg-gray-50 dark:bg-gray-800' },
            { label: 'In Stock', value: summary.inStock, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
            { label: 'Low Stock', value: summary.lowStock, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            { label: 'Out of Stock', value: summary.outOfStock, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
          ].map(s => (
            <div key={s.label} className={`${s.bg} rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700`}>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search products or SKU..." value={search} onChange={e => setSearch(e.target.value)}
                className="pl-9 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700" />
            </div>
            <Select value={catFilter} onValueChange={setCatFilter}>
              <SelectTrigger className="h-9 w-36 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {(['table', 'gallery'] as ViewMode[]).map(v => (
                <button key={v} onClick={() => setViewMode(v)}
                  className={cn('p-1.5 rounded-md transition-colors', viewMode === v ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400')}>
                  {v === 'table' ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {viewMode === 'table' ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3">Product</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden sm:table-cell">SKU</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden md:table-cell">Category</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3">Price/m</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden md:table-cell">Stock</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden sm:table-cell">Stock Status</th>
                    <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden lg:table-cell">Active</th>
                    <th className="text-right text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {filtered.length === 0 ? (
                    <tr><td colSpan={8} className="py-12 text-center">
                      <Package className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">No products found</p>
                    </td></tr>
                  ) : filtered.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 flex-shrink-0 relative cursor-pointer group" onClick={() => product.imageUrl && setPreviewProduct(product)}>
                            <ProductImage product={product} size="sm" />
                            {product.imageUrl && (
                              <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <ZoomIn className="w-4 h-4 text-white" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-white max-w-[160px] truncate">{product.name}</p>
                            {product.description && <p className="text-xs text-gray-400 max-w-[160px] truncate">{product.description}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <code className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-1.5 py-0.5 rounded">{product.sku}</code>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 hidden md:table-cell">{product.category}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-white">${product.price.toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 hidden md:table-cell">{product.stock.toLocaleString()}</td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[product.status]}`}>
                          {STATUS_LABELS[product.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', product.activeStatus === 'active' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400')}>
                          {product.activeStatus === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => openEdit(product)}>
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500 hover:text-red-600 dark:hover:text-red-400" onClick={() => setDeleteTarget(product)}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-4">
              {filtered.length === 0 ? (
                <div className="py-12 text-center">
                  <Package className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">No products found</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filtered.map(product => (
                    <div key={product.id} className="group bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                      <div className="relative w-full h-36 cursor-pointer" onClick={() => product.imageUrl && setPreviewProduct(product)}>
                        {product.imageUrl ? (
                          <>
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Eye className="w-6 h-6 text-white" />
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                            <span className="text-3xl">{product.icon}</span>
                            <span className="text-xs text-gray-400">No image</span>
                          </div>
                        )}
                        <span className={cn('absolute top-2 right-2 inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium', STATUS_STYLES[product.status])}>
                          {STATUS_LABELS[product.status]}
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{product.name}</p>
                        {product.description && <p className="text-xs text-gray-400 mt-0.5 truncate">{product.description}</p>}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{product.category} · ${product.price.toFixed(2)}/m</p>
                        <div className="flex items-center gap-1 mt-2">
                          <Button variant="ghost" size="icon" className="w-7 h-7 text-gray-500 hover:text-blue-600" onClick={() => openEdit(product)}>
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-7 h-7 text-gray-500 hover:text-red-600" onClick={() => setDeleteTarget(product)}>
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Dialog open={modal !== null} onOpenChange={() => setModal(null)}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{modal === 'add' ? 'Add New Product' : 'Edit Product'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-5 py-2">
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Product Image</Label>
              <div className="flex gap-2 mb-3">
                {(['upload', 'url'] as ImageTab[]).map(tab => (
                  <button key={tab} onClick={() => setForm(f => ({ ...f, imageTab: tab }))}
                    className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                      form.imageTab === tab
                        ? 'bg-blue-50 border-blue-300 text-blue-600 dark:bg-blue-900/30 dark:border-blue-700 dark:text-blue-400'
                        : 'bg-gray-50 border-gray-200 text-gray-600 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400')}>
                    {tab === 'upload' ? <Upload className="w-3.5 h-3.5" /> : <LinkIcon className="w-3.5 h-3.5" />}
                    {tab === 'upload' ? 'Upload from Device' : 'Image URL'}
                  </button>
                ))}
              </div>

              {form.imageTab === 'upload' ? (
                <div onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop} onClick={() => fileRef.current?.click()}
                  className={cn('border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all',
                    dragOver ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700')}>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{dragOver ? 'Drop image here' : 'Click to browse or drag & drop'}</p>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG, GIF, WebP · Max 5MB</p>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input value={form.urlInput} onChange={e => setForm(f => ({ ...f, urlInput: e.target.value }))}
                    placeholder="https://example.com/image.jpg" className="flex-1 text-sm"
                    onKeyDown={e => e.key === 'Enter' && handleUrlLoad()} />
                  <Button variant="outline" onClick={handleUrlLoad} className="gap-1.5"><Eye className="w-4 h-4" /> Load</Button>
                </div>
              )}

              {form.imageUrl && (
                <div className="relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                  <img src={form.imageUrl} alt="Preview" className="w-full h-40 object-cover"
                    onError={() => { setForm(f => ({ ...f, imageUrl: '' })); toast.error('Image could not be loaded.'); }} />
                  <button onClick={() => setForm(f => ({ ...f, imageUrl: '', urlInput: '' }))}
                    className="absolute top-2 right-2 w-7 h-7 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">Preview</div>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-4">
              <div className="space-y-1.5">
                <Label>Product Name <span className="text-red-500">*</span></Label>
                <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Cat6 Data Cable" />
              </div>
              <div className="space-y-1.5">
                <Label>Description</Label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Brief description of the product..."
                  rows={3}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none dark:bg-gray-800 dark:border-gray-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>SKU <span className="text-red-500">*</span></Label>
                  <Input value={form.sku} onChange={e => setForm(f => ({ ...f, sku: e.target.value }))} placeholder="DAT-C6-UTP" />
                </div>
                <div className="space-y-1.5">
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Price per metre ($) <span className="text-red-500">*</span></Label>
                  <Input value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="0.00" type="number" step="0.01" min="0" />
                </div>
                <div className="space-y-1.5">
                  <Label>Stock (metres) <span className="text-red-500">*</span></Label>
                  <Input value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} placeholder="0" type="number" min="0" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Status</Label>
                  <Select value={form.activeStatus} onValueChange={(v: ProductActiveStatus) => setForm(f => ({ ...f, activeStatus: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Fallback Icon</Label>
                  <Input value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} placeholder="⚡" className="w-full text-center text-lg" />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModal(null)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSave}>
              {modal === 'add' ? 'Save Product' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteTarget !== null} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Delete Product</DialogTitle></DialogHeader>
          <p className="text-sm text-gray-600 dark:text-gray-400 py-2">Delete <strong>{deleteTarget?.name}</strong>? This cannot be undone.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={previewProduct !== null} onOpenChange={() => setPreviewProduct(null)}>
        <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
          {previewProduct?.imageUrl && (
            <>
              <img src={previewProduct.imageUrl} alt={previewProduct.name} className="w-full max-h-80 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">{previewProduct.name}</h3>
                {previewProduct.description && <p className="text-sm text-gray-500 mt-1">{previewProduct.description}</p>}
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{previewProduct.category} · ${previewProduct.price.toFixed(2)}/m · {previewProduct.stock.toLocaleString()} in stock</p>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" className="flex-1" onClick={() => { setPreviewProduct(null); openEdit(previewProduct); }}>
                    <Pencil className="w-4 h-4 mr-2" /> Edit Product
                  </Button>
                  <Button variant="outline" onClick={() => setPreviewProduct(null)}>Close</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
