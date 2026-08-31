import React, { useState } from 'react';
import { Store, Product } from '@/lib/types';
import { getI18n } from '@/lib/i18n';
import {
  Package,
  Plus,
  Search,
  Sparkles,
  Edit2,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Tag,
  DollarSign,
  Layers,
  X,
  Wand2,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

interface ProductManagerProps {
  store: Store;
  products: Product[];
  onRefresh: () => void;
}

export const ProductManager: React.FC<ProductManagerProps> = ({ store, products, onRefresh }) => {
  const t = getI18n(store.adminLanguage);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [stock, setStock] = useState('10');
  const [category, setCategory] = useState('General');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [tags, setTags] = useState('');
  const [featured, setFeatured] = useState(false);

  // AI Assistant State
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiRawKeywords, setAiRawKeywords] = useState('');
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuccess, setAiSuccess] = useState(false);

  // Categories list
  const categories = Array.from(new Set(products.map((p) => p.category))).filter(Boolean);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openCreateModal = () => {
    setEditingProduct(null);
    setName('');
    setSku(`SKU-${Date.now().toString().slice(-4)}`);
    setPrice('29.99');
    setCompareAtPrice('39.99');
    setStock('15');
    setCategory(categories[0] || 'General');
    setDescription('');
    setImageUrl(`https://picsum.photos/seed/prod-${Date.now()}/800/800`);
    setTags('nuevo, oferta, destacado');
    setFeatured(false);
    setAiRawKeywords('');
    setAiSuccess(false);
    setAiError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setName(prod.name);
    setSku(prod.sku);
    setPrice(prod.price.toString());
    setCompareAtPrice(prod.compareAtPrice ? prod.compareAtPrice.toString() : '');
    setStock(prod.stock.toString());
    setCategory(prod.category);
    setDescription(prod.description);
    setImageUrl(prod.imageUrl);
    setTags(prod.tags.join(', '));
    setFeatured(prod.featured);
    setAiRawKeywords('');
    setAiSuccess(false);
    setAiError(null);
    setIsModalOpen(true);
  };

  const handleGenerateAiDescription = async () => {
    if (!name.trim()) {
      setAiError('Por favor ingresa primero el nombre del producto.');
      return;
    }

    try {
      setIsGeneratingAi(true);
      setAiError(null);
      setAiSuccess(false);

      const res = await fetch('/api/padmin/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': store.id, // Strict tenant header
        },
        body: JSON.stringify({
          action: 'generate_description',
          productName: name,
          category,
          rawFeatures: aiRawKeywords || `${name} de alta gama, confeccionado con materiales premium y garantía.`,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error al generar con IA');

      if (data.description) {
        setDescription(data.description);
      } else if (data.result) {
        setDescription(data.result);
      }

      if (data.tags && Array.isArray(data.tags)) {
        setTags(data.tags.join(', '));
      }

      setAiSuccess(true);
    } catch (err: any) {
      setAiError(err.message);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const tagList = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const payload = {
        name,
        sku,
        price: parseFloat(price) || 0,
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : undefined,
        stock: parseInt(stock, 10) || 0,
        category,
        description,
        imageUrl: imageUrl || `https://picsum.photos/seed/${name}/800/800`,
        tags: tagList,
        featured,
        status: 'active',
      };

      let res;
      if (editingProduct) {
        res = await fetch(`/api/padmin/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-store-id': store.id, // Mandatory tenant header
          },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch('/api/padmin/products', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-store-id': store.id, // Mandatory tenant header
          },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al guardar el producto.');
      }

      setIsModalOpen(false);
      onRefresh();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto del inventario?')) return;

    try {
      const res = await fetch(`/api/padmin/products/${productId}`, {
        method: 'DELETE',
        headers: {
          'x-store-id': store.id, // Mandatory tenant header
        },
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al eliminar el producto.');
      }

      onRefresh();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-400" />
            {t.products.title} ({products.length})
          </h2>
          <p className="text-xs text-zinc-400">
            {t.products.subtitle} • {store.currencySymbol} ({store.currency})
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-4 py-2 rounded-xl text-xs shadow-lg shadow-blue-600/20 transition transform active:scale-95"
        >
          <Plus className="w-4 h-4" />
          {t.products.addNew}
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder={t.products.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
        >
          <option value="all">{t.products.allCategories}</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950/80 text-zinc-400 uppercase text-[11px] font-semibold border-b border-zinc-800">
              <tr>
                <th className="px-5 py-3">{t.products.product}</th>
                <th className="px-5 py-3">{t.products.sku}</th>
                <th className="px-5 py-3">{t.products.category}</th>
                <th className="px-5 py-3">{t.products.price}</th>
                <th className="px-5 py-3">{t.products.stock}</th>
                <th className="px-5 py-3">{t.products.status}</th>
                <th className="px-5 py-3 text-right">{t.products.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-zinc-500 text-xs">
                    {t.products.noProducts}
                  </td>
                </tr>
              ) : (
                filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-zinc-800/40 transition">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          className="w-10 h-10 rounded-lg object-cover bg-zinc-950 border border-zinc-800"
                        />
                        <div>
                          <p className="font-semibold text-white text-sm">{prod.name}</p>
                          <p className="text-zinc-500 text-[11px] truncate max-w-xs">{prod.description}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-3.5 font-mono text-[11px] text-zinc-400">
                      {prod.sku}
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded text-[11px]">
                        {prod.category}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 font-semibold text-white">
                      {store.currencySymbol}{prod.price.toFixed(2)}
                      {prod.compareAtPrice && (
                        <span className="text-[10px] text-zinc-500 line-through ml-1.5 font-normal">
                          {store.currencySymbol}{prod.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-3.5">
                      {prod.stock > 5 ? (
                        <span className="text-emerald-400 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {prod.stock} {t.products.inStock}
                        </span>
                      ) : prod.stock > 0 ? (
                        <span className="text-amber-400 font-medium flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {prod.stock} ({t.products.lowStock})
                        </span>
                      ) : (
                        <span className="text-red-400 font-medium">{t.products.outOfStock}</span>
                      )}
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[10px] uppercase font-bold">
                        {prod.status === 'active' ? t.common.active : prod.status}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(prod)}
                          className="p-1.5 text-zinc-400 hover:text-blue-400 hover:bg-zinc-800 rounded-lg transition"
                          title={t.products.edit}
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition"
                          title={t.products.delete}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Create / Edit Product with Gemini AI Copywriter */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/50">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-400" />
                <h3 className="text-base font-bold text-white">
                  {editingProduct ? `${t.products.edit}: ${editingProduct.name}` : t.products.addNew}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.name} *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Sofá Modular Nórdico"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.sku} *</label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-blue-500 font-mono text-xs"
                  />
                </div>
              </div>

              {/* Gemini AI Smart Description Generator Box */}
              <div className="bg-gradient-to-r from-blue-950/40 via-purple-950/30 to-zinc-900 border border-blue-800/40 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-blue-200">
                      {t.products.aiGenerateDesc}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleGenerateAiDescription}
                    disabled={isGeneratingAi}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm transition disabled:opacity-50"
                  >
                    {isGeneratingAi ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Generando...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3.5 h-3.5" />
                        {t.products.aiGenerateDesc}
                      </>
                    )}
                  </button>
                </div>

                {aiSuccess && (
                  <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    ¡Descripción generada exitosamente con Gemini AI!
                  </div>
                )}
                {aiError && <div className="text-[11px] text-red-400">{aiError}</div>}
              </div>

              {/* Description TextArea */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.description}</label>
                <textarea
                  rows={3}
                  placeholder="Descripción detallada para la tienda online..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-blue-500 leading-relaxed"
                />
              </div>

              {/* Price, Stock & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    {t.products.price} ({store.currencySymbol}) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Precio Comparación
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Opcional"
                    value={compareAtPrice}
                    onChange={(e) => setCompareAtPrice(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.stock}</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.category}</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Ej. Iluminación, Muebles, Audio..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.image}</label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">{t.products.tags}</label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="madera, diseño, nórdico, oferta"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs shadow-lg shadow-blue-600/30 transition transform active:scale-95"
                >
                  {t.products.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
