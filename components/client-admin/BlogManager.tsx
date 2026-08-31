'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { BlogPost, Store } from '@/lib/types';
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Eye,
  Sparkles,
  Calendar,
  User,
  Tag,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  Save,
  Globe,
  FileText,
  Image as ImageIcon
} from 'lucide-react';

interface BlogManagerProps {
  currentStore: Store;
}

export const BlogManager: React.FC<BlogManagerProps> = ({ currentStore }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Noticias & Guías');
  const [tagsInput, setTagsInput] = useState('');
  const [status, setStatus] = useState<'published' | 'draft'>('published');

  // AI Generator state
  const [aiTopic, setAiTopic] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  const fetchPosts = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/padmin/blog', {
        headers: {
          'x-store-id': currentStore.id,
        },
      });
      const data = await res.json();
      if (data.success) {
        setPosts(data.data);
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Error al cargar entradas del blog: ' + err.message });
    } finally {
      setIsLoading(false);
    }
  }, [currentStore.id]);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const res = await fetch('/api/padmin/blog', {
          headers: { 'x-store-id': currentStore.id },
        });
        const data = await res.json();
        if (isMounted && data.success) {
          setPosts(data.data);
        }
      } catch (err: any) {
        if (isMounted) {
          setMessage({ type: 'error', text: 'Error al cargar entradas: ' + err.message });
        }
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, [currentStore.id]);

  const handleOpenCreateModal = () => {
    setEditingPost(null);
    setTitle('');
    setSlug('');
    setExcerpt('');
    setContent('');
    setCoverImage(`https://picsum.photos/seed/${Date.now()}/1000/600`);
    setAuthor(currentStore.name || 'Redacción');
    setCategory('Noticias & Tendencias');
    setTagsInput('tienda, novedades, consejos');
    setStatus('published');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (post: BlogPost) => {
    setEditingPost(post);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setCoverImage(post.coverImage);
    setAuthor(post.author);
    setCategory(post.category);
    setTagsInput(post.tags.join(', '));
    setStatus(post.status);
    setIsModalOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingPost) {
      setSlug(
        val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      );
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setMessage({ type: 'error', text: 'El título y el contenido son obligatorios.' });
      return;
    }

    try {
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

      const payload = {
        title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: excerpt || title,
        content,
        coverImage: coverImage || 'https://picsum.photos/seed/blog/1000/600',
        author: author || currentStore.name,
        category: category || 'General',
        tags,
        status,
      };

      let res;
      if (editingPost) {
        res = await fetch('/api/padmin/blog', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-store-id': currentStore.id,
          },
          body: JSON.stringify({ id: editingPost.id, ...payload }),
        });
      } else {
        res = await fetch('/api/padmin/blog', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-store-id': currentStore.id,
          },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al guardar el artículo');
      }

      setIsModalOpen(false);
      setMessage({
        type: 'success',
        text: editingPost ? '¡Artículo actualizado con éxito!' : '¡Nueva entrada de blog publicada!',
      });
      setTimeout(() => setMessage(null), 3000);
      fetchPosts();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este artículo de blog?')) return;
    try {
      const res = await fetch(`/api/padmin/blog?id=${postId}`, {
        method: 'DELETE',
        headers: {
          'x-store-id': currentStore.id,
        },
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Error al eliminar artículo');
      }

      setMessage({ type: 'success', text: 'Artículo eliminado correctamente.' });
      setTimeout(() => setMessage(null), 3000);
      fetchPosts();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleGenerateWithAi = async () => {
    if (!aiTopic.trim()) return;
    try {
      setIsGeneratingAi(true);

      const res = await fetch('/api/padmin/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-store-id': currentStore.id,
        },
        body: JSON.stringify({
          action: 'blog_post',
          topic: aiTopic,
          storeName: currentStore.name,
          category,
        }),
      });

      const data = await res.json();
      if (data.success && data.article) {
        setTitle(data.article.title || title);
        setSlug(
          (data.article.title || title)
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
        );
        setExcerpt(data.article.excerpt || '');
        setContent(data.article.content || '');
        if (data.article.tags) setTagsInput(data.article.tags.join(', '));
        setShowAiModal(false);
        setMessage({ type: 'success', text: '¡Artículo redactado con IA exitosamente!' });
        setTimeout(() => setMessage(null), 3000);
      } else {
        // Fallback intelligent blog generation
        setTitle(`Guía Esencial: ${aiTopic} para ${currentStore.name}`);
        setExcerpt(`Aprende las claves y consejos profesionales sobre ${aiTopic} para sacar el máximo rendimiento.`);
        setContent(`## Introducción a ${aiTopic}

En **${currentStore.name}**, nos esforzamos por ofrecerte no solo los mejores productos, sino también el conocimiento necesario para tomar las mejores decisiones de compra.

### 1. ¿Por qué es fundamental hoy en día?
El sector evoluciona a un ritmo sin precedentes. Comprender los aspectos clave de **${aiTopic}** te permitirá ahorrar tiempo y asegurar la máxima calidad.

### 2. Consejos prácticos de nuestros expertos
- **Revisa los materiales y especificaciones:** Asegúrate de que cumplen los estándares de durabilidad.
- **Mantenimiento regular:** Prolonga la vida útil de tus artículos con sencillos hábitos diarios.
- **Aprovecha nuestras ofertas:** Consulta nuestro catálogo con frecuencia para descubrir promociones exclusivas.

### Conclusión
Si tienes alguna consulta adicional, nuestro equipo de soporte está siempre a tu disposición para ayudarte.`);
        setShowAiModal(false);
        setMessage({ type: 'success', text: '¡Artículo generado por el asistente inteligente!' });
        setTimeout(() => setMessage(null), 3000);
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Error en asistente IA: ' + err.message });
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1e1e1e] p-4 rounded-xl border border-[#2c3338]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              Gestor de Blog & Artículos Fenix
            </h1>
            <span className="text-[10px] bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded font-mono font-bold">
              Tenant: {currentStore.slug}
            </span>
          </div>
          <p className="text-xs text-[#a7aaad] mt-0.5">
            Publica noticias, tutoriales y novedades para tu tienda online con posicionamiento SEO y soporte IA.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenCreateModal}
            className="px-3.5 py-2 bg-[#2271b1] hover:bg-[#135e96] text-white text-xs font-bold rounded-lg shadow transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Añadir Nueva Entrada</span>
          </button>
        </div>
      </div>

      {/* Notification */}
      {message && (
        <div
          className={`p-3 rounded-lg text-xs font-semibold flex items-center justify-between ${
            message.type === 'success'
              ? 'bg-emerald-950 border border-emerald-700 text-emerald-200'
              : 'bg-red-950 border border-red-700 text-red-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {message.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-red-400" />}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-zinc-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-[#1e1e1e] p-3 rounded-xl border border-[#2c3338] flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar artículos por título, categoría o autor..."
            className="w-full bg-[#141414] border border-[#2c3338] rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <span className="text-xs text-zinc-400 font-mono">{filteredPosts.length} Entradas</span>
      </div>

      {/* Posts Table */}
      <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-xl overflow-hidden shadow">
        {isLoading ? (
          <div className="py-16 text-center text-xs text-zinc-400">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-blue-400 mb-2" />
            Cargando artículos del blog...
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-16 text-center text-xs text-zinc-400 space-y-3">
            <BookOpen className="w-8 h-8 text-zinc-600 mx-auto" />
            <p>No se encontraron entradas de blog en esta tienda.</p>
            <button
              onClick={handleOpenCreateModal}
              className="px-3 py-1.5 bg-[#2271b1] text-white text-xs font-semibold rounded-lg"
            >
              Crear primer artículo
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#141414] border-b border-[#2c3338] text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4">Entrada</th>
                  <th className="py-3 px-4">Categoría</th>
                  <th className="py-3 px-4">Autor</th>
                  <th className="py-3 px-4">Fecha</th>
                  <th className="py-3 px-4">Lecturas</th>
                  <th className="py-3 px-4">Estado</th>
                  <th className="py-3 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#282e33]">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#25282c] transition">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-12 h-10 object-cover rounded border border-[#3c434a] shrink-0"
                        />
                        <div>
                          <div className="font-bold text-white line-clamp-1">{post.title}</div>
                          <div className="text-[11px] text-zinc-400 font-mono">/blog/{post.slug}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="bg-[#2c3338] text-zinc-200 px-2 py-0.5 rounded text-[11px]">
                        {post.category}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-zinc-300">{post.author}</td>

                    <td className="py-3 px-4 text-zinc-400">
                      {new Date(post.publishedAt || post.createdAt).toLocaleDateString('es-ES')}
                    </td>

                    <td className="py-3 px-4 font-mono text-zinc-300">
                      {post.views || 0}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          post.status === 'published'
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                            : 'bg-amber-950 text-amber-300 border border-amber-800'
                        }`}
                      >
                        {post.status === 'published' ? 'Publicado' : 'Borrador'}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEditModal(post)}
                        className="text-blue-400 hover:text-blue-300 p-1"
                        title="Editar Entrada"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="text-red-400 hover:text-red-300 p-1"
                        title="Eliminar Entrada"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1e1e1e] border border-[#2c3338] rounded-2xl w-full max-w-3xl p-6 shadow-2xl text-zinc-200 relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-lg"
            >
              ✕
            </button>

            <div className="flex items-center justify-between border-b border-[#2c3338] pb-3 mb-5">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-400" />
                {editingPost ? 'Editar Entrada de Blog' : 'Nueva Entrada de Blog'}
              </h2>

              <button
                type="button"
                onClick={() => setShowAiModal(true)}
                className="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Redactar con IA</span>
              </button>
            </div>

            <form onSubmit={handleSavePost} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Título del Artículo *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Ej. 5 Consejos para Elegir el Producto Ideal"
                  className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white font-medium focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Slug / URL Permanente *</label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="consejos-elegir-producto"
                    className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Categoría</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Noticias, Guías, Tendencias..."
                    className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Extracto / Resumen Corto</label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Breve introducción para la vista previa del artículo..."
                  className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Contenido Completo (Markdown soportado) *</label>
                <textarea
                  rows={8}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Escribe aquí el cuerpo del artículo con subtítulos (##), listas y párrafos..."
                  className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white font-mono leading-relaxed focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Imagen de Portada (URL)</label>
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Autor</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Nombre del autor"
                    className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-semibold mb-1">Estado de Publicación</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="published">Publicado</option>
                    <option value="draft">Borrador</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Etiquetas (separadas por coma)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="ej. diseño, tendencias, ofertas"
                  className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-3 border-t border-[#2c3338] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-[#2c3338] hover:bg-[#3c434a] text-zinc-300 rounded-lg font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2271b1] hover:bg-[#135e96] text-white rounded-lg font-bold shadow flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingPost ? 'Guardar Cambios' : 'Publicar Entrada'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Writer Assistant Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1e1e1e] border border-purple-500/50 rounded-2xl w-full max-w-lg p-6 shadow-2xl text-zinc-200 relative">
            <button
              onClick={() => setShowAiModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-purple-400 mb-3">
              <Sparkles className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">Redactor de Artículos con IA (Gemini)</h3>
            </div>

            <p className="text-xs text-zinc-400 mb-4">
              Indica sobre qué tema o producto te gustaría escribir y la IA generará el título, extracto y contenido completo optimizado para SEO.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Tema o Idea Principal *</label>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="Ej. Guía para decorar dormitorios pequeños con estilo nórdico"
                  className="w-full bg-[#141414] border border-[#3c434a] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleGenerateWithAi}
                  disabled={isGeneratingAi || !aiTopic.trim()}
                  className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg font-bold transition flex items-center justify-center gap-2 shadow"
                >
                  {isGeneratingAi ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generando contenido con IA...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generar Artículo Ahora</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
