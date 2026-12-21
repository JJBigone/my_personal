import React, { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { portfolioService } from '../services/portfolioService';
import { UNIT5_CATEGORY, UNIT6_CATEGORY, UNIT6_TITLE, ONLINE_QUIZ_CATEGORY, ONLINE_QUIZ_PROJECT } from '../data/initialProjects';
import type { Project } from '../types/portfolio';
import { ProjectCard } from '../components/projects/ProjectCard';
import Folder, { type FolderItem } from '../components/ui/Folder';
import { ImageLightbox } from '../components/ui/ImageLightbox';
import { Sparkles, ArrowRight, ExternalLink, Layers, LayoutGrid, Search, ChevronLeft, ChevronRight, X, FileText } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial view mode from URL param (?view=grid) or fallback to sessionStorage / default
  const [viewMode, setViewMode] = useState<'folders' | 'grid'>(() => {
    const urlView = searchParams.get('view');
    if (urlView === 'grid' || urlView === 'folders') return urlView;
    try {
      const saved = sessionStorage.getItem('workshops_view_mode');
      if (saved === 'grid' || saved === 'folders') return saved;
    } catch {
      // ignore
    }
    return 'folders';
  });

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // Read initial category from URL param (?category=...) or fallback to sessionStorage / default 'All'
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const urlCat = searchParams.get('category');
    if (urlCat) return urlCat;
    try {
      const saved = sessionStorage.getItem('workshops_selected_category');
      if (saved) return saved;
    } catch {
      // ignore
    }
    return 'All';
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeItemToast, setActiveItemToast] = useState<{ title: string; href?: string } | null>(null);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const toastRef = useRef<HTMLDivElement>(null);

  // Sync category changes to state, sessionStorage, and URL search params
  const handleCategoryChange = useCallback((category: string) => {
    setSelectedCategory(category);
    try {
      sessionStorage.setItem('workshops_selected_category', category);
    } catch {
      // ignore
    }
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (category && category !== 'All') {
          next.set('category', category);
        } else {
          next.delete('category');
        }
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  // Sync viewMode changes to URL and sessionStorage
  const handleViewModeChange = useCallback((mode: 'folders' | 'grid', categoryOverride?: string) => {
    setViewMode(mode);
    try {
      sessionStorage.setItem('workshops_view_mode', mode);
    } catch {
      // ignore
    }

    const targetCat = categoryOverride !== undefined ? categoryOverride : selectedCategory;
    if (categoryOverride !== undefined) {
      setSelectedCategory(categoryOverride);
      try {
        sessionStorage.setItem('workshops_selected_category', categoryOverride);
      } catch {
        // ignore
      }
    }

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set('view', mode);
        if (targetCat && targetCat !== 'All') {
          next.set('category', targetCat);
        } else {
          next.delete('category');
        }
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams, selectedCategory]);

  // Sync if URL search params change (e.g. user navigated back from project detail with ?view=grid)
  useEffect(() => {
    const urlView = searchParams.get('view');
    if (urlView === 'grid' && viewMode !== 'grid') {
      setViewMode('grid');
      try {
        sessionStorage.setItem('workshops_view_mode', 'grid');
      } catch {
        // ignore
      }
    } else if (urlView === 'folders' && viewMode !== 'folders') {
      setViewMode('folders');
      try {
        sessionStorage.setItem('workshops_view_mode', 'folders');
      } catch {
        // ignore
      }
    }

    const urlCat = searchParams.get('category');
    if (urlCat && urlCat !== selectedCategory) {
      setSelectedCategory(urlCat);
      try {
        sessionStorage.setItem('workshops_selected_category', urlCat);
      } catch {
        // ignore
      }
    } else if (!urlCat && searchParams.has('view')) {
      try {
        const saved = sessionStorage.getItem('workshops_selected_category');
        if (saved && saved !== selectedCategory) {
          setSelectedCategory(saved);
        }
      } catch {
        // ignore
      }
    }
  }, [searchParams, viewMode, selectedCategory]);

  useEffect(() => {
    // If the cache contains legacy initial mock data, clear it so user starts fresh
    localStorage.removeItem('portfolio_custom_projects');

    portfolioService.getPublishedProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  // Auto-dismiss or outside-click dismiss for activeItemToast
  useEffect(() => {
    if (!activeItemToast) return;

    // Auto-dismiss after 6 seconds
    const timer = setTimeout(() => {
      setActiveItemToast(null);
    }, 6000);

    const handleOutsideClick = (e: MouseEvent | PointerEvent) => {
      if (toastRef.current && !toastRef.current.contains(e.target as Node)) {
        setActiveItemToast(null);
      }
    };

    const timeoutId = setTimeout(() => {
      document.addEventListener('pointerdown', handleOutsideClick);
    }, 150);

    return () => {
      clearTimeout(timer);
      clearTimeout(timeoutId);
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [activeItemToast]);

  // Compute dynamic categories based on loaded projects
  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [projects]);

  const categoryBar = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const bar = categoryBar.current;
    if (!bar) return;

    const updateArrows = () => {
      setCanScrollLeft(bar.scrollLeft > 1);
      setCanScrollRight(bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 1);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const before = bar.scrollLeft;
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bar.clientWidth : 1;
      bar.scrollLeft += event.deltaY * scale;
      // Let the page scroll normally at either end of the list.
      if (bar.scrollLeft !== before) event.preventDefault();
    };

    const observer = new ResizeObserver(updateArrows);
    observer.observe(bar);
    bar.addEventListener('scroll', updateArrows);
    bar.addEventListener('wheel', onWheel, { passive: false });
    updateArrows();
    return () => {
      observer.disconnect();
      bar.removeEventListener('scroll', updateArrows);
      bar.removeEventListener('wheel', onWheel);
    };
  }, [viewMode, categories]);

  useEffect(() => {
    categoryBar.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({
      inline: 'nearest', block: 'nearest',
    });
  }, [viewMode, categories, selectedCategory]);

  const scrollCategories = (direction: number) => {
    const bar = categoryBar.current;
    if (bar) bar.scrollBy({ left: direction * bar.clientWidth * 0.8, behavior: 'smooth' });
  };

  // Filter projects by category and search term for Grid View
  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchCategory = selectedCategory === 'All' || project.category === selectedCategory;

      if (!q) return matchCategory;

      const titleMatch = project.title?.toLowerCase().includes(q) ?? false;
      const shortDescMatch = project.short_description?.toLowerCase().includes(q) ?? false;
      const descMatch = project.description?.toLowerCase().includes(q) ?? false;
      const categoryMatch = project.category?.toLowerCase().includes(q) ?? false;
      const tagsMatch = project.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;
      const techMatch = project.technologies?.some((t) => t.toLowerCase().includes(q)) ?? false;

      const matchSearch = titleMatch || shortDescMatch || descMatch || categoryMatch || tagsMatch || techMatch;

      return matchCategory && matchSearch;
    });
  }, [projects, selectedCategory, searchQuery]);


  // Dynamic items mapped from projects data
  const unit1Items: FolderItem[] = useMemo(() => {
    return projects
      .filter((p) => p.category?.includes('หน่วยการเรียนรู้ที่ 1') || p.tags?.some(t => t.includes('หน่วยการเรียนรู้ที่ 1')))
      .map((p) => ({
        title: p.title,
        description: p.short_description,
        image: p.cover_image_url,
        href: `/projects/${p.slug}`,
      }));
  }, [projects]);

  const unit2Items: FolderItem[] = useMemo(() => {
    return projects
      .filter((p) => p.category?.includes('หน่วยการเรียนรู้ที่ 2') || p.tags?.some(t => t.includes('หน่วยการเรียนรู้ที่ 2')))
      .map((p) => ({
        title: p.title,
        description: p.short_description,
        image: p.cover_image_url,
        href: `/projects/${p.slug}`,
      }));
  }, [projects]);

  const unit3Items: FolderItem[] = useMemo(() => {
    return projects
      .filter((p) => p.category?.includes('หน่วยการเรียนรู้ที่ 3') || p.tags?.some(t => t.includes('หน่วยการเรียนรู้ที่ 3')))
      .map((p) => ({
        title: p.title,
        description: p.short_description,
        image: p.cover_image_url,
        href: `/projects/${p.slug}`,
      }));
  }, [projects]);

  const unit4Items: FolderItem[] = useMemo(() => {
    return projects
      .filter((p) => p.category?.includes('หน่วยการเรียนรู้ที่ 4') || p.tags?.some(t => t.includes('หน่วยการเรียนรู้ที่ 4')))
      .map((p) => ({
        title: p.title,
        description: p.short_description,
        image: p.cover_image_url,
        href: `/projects/${p.slug}`,
      }));
  }, [projects]);

  const unit5Items: FolderItem[] = useMemo(() => {
    return projects
      .filter((p) => p.category?.includes('หน่วยการเรียนรู้ที่ 5') || p.tags?.some(t => t.includes('หน่วยการเรียนรู้ที่ 5')))
      .map((p) => ({
        title: p.title,
        description: p.short_description,
        image: p.cover_image_url,
        href: `/projects/${p.slug}`,
      }));
  }, [projects]);

  const itemsForCategory = (category: string): FolderItem[] => {
    return projects
      .filter((project) => project.category === category)
      .map((project) => ({
        title: project.title,
        description: project.short_description,
        image: project.cover_image_url,
        href: `/projects/${project.slug}`,
      }));
  };
  const quizUrl = projects.find((project) => project.slug === ONLINE_QUIZ_PROJECT.slug)?.project_url;


  return (
    <div className="w-full min-h-screen pt-24 pb-16 px-4 sm:px-8 xl:px-12 flex flex-col items-center relative overflow-visible">
      {/* Ambient background dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#243D32 1.4px, transparent 1.6px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top Floating Control Bar: View Switcher */}
      <div className="w-full max-w-[1600px] flex items-center justify-between gap-4 mb-6 relative z-30">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#355746] animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#243D32]">
            {viewMode === 'folders' ? 'โฟลเดอร์ 3D' : 'ชิ้นงานทั้งหมด'}
          </span>
        </div>

        {/* View Mode Switcher (Folders vs Full Grid) */}
        <div className="flex items-center p-1 rounded-2xl glass-panel shadow-sm border border-[#D9C8AA]/40">
          <button
            type="button"
            onClick={() => {
              setActiveItemToast(null);
              handleViewModeChange('folders');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'folders'
                ? 'bg-[#355746] text-[#FAF8F2] shadow-sm'
                : 'text-[#4B382D] hover:text-[#243D32]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>โฟลเดอร์ 3D</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveItemToast(null);
              handleViewModeChange('grid');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#355746] text-[#FAF8F2] shadow-sm'
                : 'text-[#4B382D] hover:text-[#243D32]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>มุมมองตาราง (Grid)</span>
          </button>
        </div>
      </div>

      {/* Active Item Toast / Action Banner when an item is clicked */}
      {activeItemToast && (
        <div
          ref={toastRef}
          className="fixed top-24 z-50 p-4 rounded-2xl bg-[#355746] text-[#FAF8F2] flex items-center gap-4 shadow-xl border border-[#FAF8F2]/20 animate-in fade-in slide-in-from-top-3 duration-300"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#A0A37A]" />
            <span className="text-sm font-medium">
              Selected: <strong>{activeItemToast.title}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            {activeItemToast.href && (
              <Link
                to={activeItemToast.href}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveItemToast(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8F2] text-[#243D32] hover:bg-[#F3EBDD] font-bold text-xs shadow-md transition-all cursor-pointer z-50 hover:scale-105 active:scale-95"
              >
                <span>View Workshop</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveItemToast(null);
              }}
              className="px-2.5 py-1 rounded-full text-xs text-[#FAF8F2]/70 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Mode 1: 3D Folders (Full Width & Clean) */}
      {viewMode === 'folders' ? (
        projects.length === 0 && !loading ? (
          <div className="w-full max-w-2xl mx-auto my-auto py-16 px-6 text-center glass-panel rounded-3xl space-y-4 border border-[#82977B]/30 shadow-lg">
            <div className="w-16 h-16 rounded-2xl bg-[#355746]/10 border border-[#355746]/20 flex items-center justify-center mx-auto text-[#355746]">
              <Layers className="w-8 h-8 opacity-75" />
            </div>
            <h3 className="text-xl font-bold text-[#243D32]">ยังไม่มีผลงานในระบบ</h3>
            <p className="text-sm text-[#746F64] max-w-md mx-auto">
              ผลงานตัวอย่างถูกนำออกเรียบร้อยแล้ว คุณสามารถเข้าสู่ระบบ Admin เพื่อเพิ่มผลงานจริงได้ในภายหลัง
            </p>
          </div>
        ) : (
        <div
          className="w-full max-w-[1600px] flex-1 flex flex-col justify-center items-center py-8 my-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveItemToast(null);
            }
          }}
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 justify-items-center gap-12 lg:gap-x-16 xl:gap-x-20 py-10">
            {/* 1. การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1 */}
            <div 
              className="flex flex-col items-center relative transition-all duration-300 cursor-pointer group"
              onClick={() => {
                setSearchQuery('');
                handleViewModeChange('grid', 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1');
              }}
            >
              <Folder
                label="การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1"
                mode="flap"
                variant="solid"
                color="#355746"
                paperColor="#FAF8F2"
                theme="light"
                size={1.25}
                draggable={false}
                items={unit1Items}
                onItemClick={(item) => {
                  if (item && typeof item === 'object' && 'href' in item && item.href) {
                    navigate(item.href);
                  } else {
                    setSearchQuery('');
                    handleViewModeChange('grid', 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1');
                  }
                }}
              />
              <div className="mt-8 text-center max-w-[340px] space-y-3">
                <div>
                  <span className="text-lg sm:text-xl font-black text-[#355746] tracking-wide block leading-snug group-hover:text-[#243D32] transition-colors">
                    การพัฒนาระบบสารสนเทศ
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#80634D] block mt-1">
                    หน่วยการเรียนรู้ที่ 1
                  </span>
                </div>
                
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery('');
                    handleViewModeChange('grid', 'การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#355746] hover:bg-[#243D32] text-[#FAF8F2] font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[#D9C8AA]" />
                  <span>เปิดดูในมุมมอง Grid ({unit1Items.length} ชิ้น)</span>
                </button>
              </div>
            </div>

            {/* 2. หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2 */}
            <div 
              className="flex flex-col items-center relative transition-all duration-300 cursor-pointer group"
              onClick={() => {
                setSearchQuery('');
                handleViewModeChange('grid', 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2');
              }}
            >
              <Folder
                label="หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2"
                mode="flap"
                variant="solid"
                color="#80634D"
                paperColor="#FAF8F2"
                theme="light"
                size={1.25}
                draggable={false}
                items={unit2Items}
                onItemClick={(item) => {
                  if (item && typeof item === 'object' && 'href' in item && item.href) {
                    navigate(item.href);
                  } else {
                    setSearchQuery('');
                    handleViewModeChange('grid', 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2');
                  }
                }}
              />
              <div className="mt-8 text-center max-w-[340px] space-y-3">
                <div>
                  <span className="text-lg sm:text-xl font-black text-[#80634D] tracking-wide block leading-snug group-hover:text-[#4B382D] transition-colors">
                    หลักการและแนวคิดเชิงวัตถุ
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#355746] block mt-1">
                    หน่วยการเรียนรู้ที่ 2
                  </span>
                </div>
                
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery('');
                    handleViewModeChange('grid', 'หลักการและแนวคิดเชิงวัตถุ หน่วยการเรียนรู้ที่ 2');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#80634D] hover:bg-[#4B382D] text-[#FAF8F2] font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[#D9C8AA]" />
                  <span>เปิดดูในมุมมอง Grid ({unit2Items.length} ชิ้น)</span>
                </button>
              </div>
            </div>

            {/* 3. หลักการออกแบบ หน่วยการเรียนรู้ที่ 3 */}
            <div
              className="flex flex-col items-center relative transition-all duration-300 cursor-pointer group"
              onClick={() => {
                setSearchQuery('');
                handleViewModeChange('grid', 'หลักการออกแบบ หน่วยการเรียนรู้ที่ 3');
              }}
            >
              <Folder
                label="หลักการออกแบบ หน่วยการเรียนรู้ที่ 3"
                mode="flap"
                variant="solid"
                color="#A0A37A"
                paperColor="#FAF8F2"
                theme="light"
                size={1.25}
                draggable={false}
                items={unit3Items}
                onItemClick={(item) => {
                  if (item && typeof item === 'object' && 'href' in item && item.href) {
                    navigate(item.href);
                  } else {
                    setSearchQuery('');
                    handleViewModeChange('grid', 'หลักการออกแบบ หน่วยการเรียนรู้ที่ 3');
                  }
                }}
              />
              <div className="mt-8 text-center max-w-[340px] space-y-3">
                <div>
                  <span className="text-lg sm:text-xl font-black text-[#6F714F] tracking-wide block leading-snug group-hover:text-[#4B4D35] transition-colors">
                    หลักการออกแบบ
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#80634D] block mt-1">
                    หน่วยการเรียนรู้ที่ 3
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery('');
                    handleViewModeChange('grid', 'หลักการออกแบบ หน่วยการเรียนรู้ที่ 3');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6F714F] hover:bg-[#4B4D35] text-[#FAF8F2] font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[#F3EBDD]" />
                  <span>เปิดดูในมุมมอง Grid ({unit3Items.length} ชิ้น)</span>
                </button>
              </div>
            </div>

            {/* 4. กระบวนการคิดวิเคราะห์และออกแบบเชิงวัตถุ หน่วยที่ 4 */}
            <div
              className="flex flex-col items-center relative transition-all duration-300 cursor-pointer group"
              onClick={() => {
                setSearchQuery('');
                handleViewModeChange('grid', 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4');
              }}
            >
              <Folder
                label="กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4"
                mode="flap"
                variant="solid"
                color="#4F6332"
                paperColor="#FAF8F2"
                theme="light"
                size={1.25}
                draggable={false}
                items={unit4Items}
                onItemClick={(item) => {
                  if (item && typeof item === 'object' && 'href' in item && item.href) {
                    navigate(item.href);
                  } else {
                    setSearchQuery('');
                    handleViewModeChange('grid', 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4');
                  }
                }}
              />
              <div className="mt-8 text-center max-w-[340px] space-y-3">
                <div>
                  <span className="text-lg sm:text-xl font-black text-[#4F6332] tracking-wide block leading-snug group-hover:text-[#314020] transition-colors">
                    กระบวนการคิดวิเคราะห์
                    <span className="block">และออกแบบเชิงวัตถุ</span>
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#80634D] block mt-1">
                    หน่วยการเรียนรู้ที่ 4
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery('');
                    handleViewModeChange('grid', 'กระบวนการคิดวิเคราะห์ และออกแบบเชิงวัตถุ หน่วยการเรียนรู้ที่ 4');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4F6332] hover:bg-[#314020] text-[#FAF8F2] font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4 text-[#F3EBDD]" />
                  <span>เปิดดูในมุมมอง Grid ({unit4Items.length} ชิ้น)</span>
                </button>
              </div>
            </div>

            {[
              {
                category: UNIT5_CATEGORY,
                title: 'โมเดลที่ใช้ออกแบบเชิงวัตถุ',
                subtitle: 'หน่วยการเรียนรู้ที่ 5',
                items: unit5Items,
              },
              {
                category: UNIT6_CATEGORY,
                title: UNIT6_TITLE,
                subtitle: 'หน่วยการเรียนรู้ที่ 6',
                items: itemsForCategory(UNIT6_CATEGORY),
              },
              {
                category: ONLINE_QUIZ_CATEGORY,
                title: ONLINE_QUIZ_CATEGORY,
                subtitle: 'หน่วยการเรียนรู้ที่ 1–5',
                items: itemsForCategory(ONLINE_QUIZ_CATEGORY),
                quizUrl,
              },
            ].map(({ category, title, subtitle, items, quizUrl }) => {
              const openGrid = () => {
                setSearchQuery('');
                handleViewModeChange('grid', category);
              };

              return (
                <div
                  key={category}
                  className="flex flex-col items-center relative transition-all duration-300 cursor-pointer group"
                  onClick={openGrid}
                >
                  <Folder
                    label={category}
                    mode="flap"
                    variant="solid"
                    color="#556B38"
                    paperColor="#FAF8F2"
                    theme="light"
                    size={1.25}
                    draggable={false}
                    items={items}
                    onItemClick={(item) => {
                      if (item && typeof item === 'object' && 'href' in item && item.href) {
                        navigate(item.href);
                      } else {
                        openGrid();
                      }
                    }}
                  />
                  <div className="mt-8 text-center max-w-[340px] space-y-3">
                    <div>
                      <span className="text-lg sm:text-xl font-black text-[#556B38] tracking-wide block leading-snug group-hover:text-[#354724] transition-colors">
                        {title}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#80634D] block mt-1">
                        {subtitle}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openGrid();
                      }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#556B38] hover:bg-[#354724] text-[#FAF8F2] font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <LayoutGrid className="w-4 h-4 text-[#F3EBDD]" />
                      <span>เปิดดูในมุมมอง Grid ({items.length} ชิ้น)</span>
                    </button>
                    {quizUrl && (
                      <a
                        href={quizUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mx-auto flex w-fit items-center gap-1.5 text-sm font-semibold text-[#355746] hover:underline"
                      >
                        ทำแบบทดสอบออนไลน์
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        )
      ) : (
        /* Mode 2: Full Grid View with Search and Filter */
        <div className="w-full max-w-7xl space-y-8 py-6">
          {/* Filter and Search Bar for Projects Grid */}
          <section className="glass-panel rounded-3xl p-4 sm:p-6 shadow-md flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category Pills */}
            <div className="flex items-center gap-2 w-full min-w-0 md:flex-1">
              <button
                type="button"
                aria-label="เลื่อนหมวดหมู่ไปทางซ้าย"
                disabled={!canScrollLeft}
                onClick={() => scrollCategories(-1)}
                className="shrink-0 rounded-full p-2 text-[#355746] bg-[#FAF8F2] enabled:hover:bg-[#E4E9DA] enabled:cursor-pointer disabled:opacity-30"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div
                ref={categoryBar}
                className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none]"
              >
                {categories.map((cat) => (
                  <button
                    key={cat}
                    aria-pressed={selectedCategory === cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#355746] cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#355746] text-[#FAF8F2] shadow-sm'
                        : 'bg-[#FAF8F2]/60 hover:bg-[#FAF8F2] text-[#4B382D]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label="เลื่อนหมวดหมู่ไปทางขวา"
                disabled={!canScrollRight}
                onClick={() => scrollCategories(1)}
                className="shrink-0 rounded-full p-2 text-[#355746] bg-[#FAF8F2] enabled:hover:bg-[#E4E9DA] enabled:cursor-pointer disabled:opacity-30"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>

            {/* Search Input with Clear Button */}
            <div className="relative w-full shrink-0 md:w-64 lg:w-80">
              <Search className="w-4 h-4 text-[#746F64] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="ค้นหาผลงาน, สไลด์, SDLC, เครื่องมือ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-9 py-2 text-sm rounded-full glass-input text-[#243D32] placeholder:text-[#746F64]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#355746]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#746F64] hover:text-[#243D32] rounded-full hover:bg-stone-200/50 transition-colors cursor-pointer"
                  title="ล้างคำค้นหา"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </section>

          {/* Search Result Feedback */}
          {searchQuery.trim() && (
            <div className="flex items-center justify-between px-2 text-xs text-[#746F64]">
              <span>
                ผลการค้นหาสำหรับ "<strong>{searchQuery.trim()}</strong>" {selectedCategory !== 'All' ? `ในหมวด ${selectedCategory}` : ''}: พบ {filteredProjects.length} ผลงาน
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleCategoryChange('All');
                }}
                className="text-[#355746] font-semibold hover:underline cursor-pointer"
              >
                ล้างการค้นหาทั้งหมด
              </button>
            </div>
          )}

          {/* Projects Grid List */}
          <section>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="glass-panel h-80 rounded-3xl animate-pulse" />
                ))}
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
                <h3 className="text-xl font-bold text-[#243D32]">
                  {projects.length === 0 ? 'ยังไม่มีผลงานในระบบ' : 'ไม่พบผลงานที่ตรงกับคำค้นหา'}
                </h3>
                <p className="text-sm text-[#746F64] max-w-md mx-auto">
                  {projects.length === 0
                    ? 'ผลงานตัวอย่างถูกนำออกแล้ว สามารถเข้าสู่ระบบ Admin เพื่อเพิ่มผลงานจริงได้'
                    : `ไม่พบผลงานที่ตรงกับ "${searchQuery.trim()}" ${
                        selectedCategory !== 'All' ? `ในหมวดหมู่ "${selectedCategory}"` : ''
                      }`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {selectedCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('All')}
                      className="px-5 py-2 rounded-full bg-[#FAF8F2] border border-[#355746] text-[#355746] text-xs font-semibold hover:bg-[#355746] hover:text-white transition-colors cursor-pointer"
                    >
                      ค้นหาคำนี้ในทุกหมวดหมู่ (All)
                    </button>
                  )}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="px-5 py-2 rounded-full bg-[#355746] text-[#FAF8F2] text-xs font-semibold hover:bg-[#243D32] transition-colors cursor-pointer"
                    >
                      ล้างคำค้นหา
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured={idx === 0 && selectedCategory === 'All' && !searchQuery}
                    onPreview={(proj) => setPreviewProject(proj)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* In-App Fullscreen Image Lightbox */}
      <ImageLightbox
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        imageUrl={previewProject?.cover_image_url || ''}
        title={previewProject?.title}
        category={previewProject?.category}
        images={
          previewProject?.gallery_images && previewProject.gallery_images.length > 0
            ? previewProject.gallery_images
            : previewProject?.cover_image_url
            ? [previewProject.cover_image_url]
            : []
        }
      />

      {/* Fullscreen Folder Overview Modal */}
      {isFolderModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsFolderModalOpen(false)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[92vh] flex flex-col bg-[#FAF8F2] rounded-3xl border border-[#82977B]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#D9C8AA]/40 bg-white/70 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#355746] text-[#FAF8F2] flex items-center justify-center shadow-md">
                  <Layers className="w-5 h-5 text-[#D9C8AA]" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-[#243D32]">
                    การพัฒนาระบบสารสนเทศ หน่วยการเรียนรู้ที่ 1
                  </h2>
                  <p className="text-xs text-[#746F64]">
                    รายการเอกสารและผลงานทั้งหมด ({unit1Items.length} ชิ้น) • คลิกเพื่อเปิดดูฉบับเต็ม
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFolderModalOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-stone-100 hover:bg-stone-200 text-[#243D32] transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body - Large, Clear Preview Grid */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects
                  .filter((p) => p.category?.includes('หน่วยการเรียนรู้ที่ 1') || p.tags?.some((t) => t.includes('หน่วยการเรียนรู้ที่ 1')))
                  .map((project) => (
                    <div
                      key={project.id}
                      onClick={() => {
                        setIsFolderModalOpen(false);
                        navigate(`/projects/${project.slug}`);
                      }}
                      className="group cursor-pointer flex flex-col bg-white rounded-3xl border border-[#82977B]/30 hover:border-[#355746] shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
                    >
                      {/* Large Thumbnail Preview */}
                      <div className="relative aspect-video sm:aspect-16/10 bg-gradient-to-br from-[#FAF8F2] to-[#EAE4D7] p-2 flex items-center justify-center overflow-hidden">
                        <img
                          src={project.cover_image_url}
                          alt={project.title}
                          className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#355746] text-white shadow-sm flex items-center gap-1">
                            {project.project_url?.endsWith('.pdf') ? (
                              <>
                                <FileText className="w-3 h-3 text-[#D9C8AA]" />
                                <span>PDF Document</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3 h-3 text-[#D9C8AA]" />
                                <span>Infographic / Image</span>
                              </>
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Content Info */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <h3 className="text-base font-bold text-[#243D32] group-hover:text-[#355746] transition-colors leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-xs text-[#746F64] line-clamp-2 leading-relaxed">
                            {project.short_description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#80634D]">
                            ดูรายละเอียดฉบับเต็ม
                          </span>
                          <div className="w-7 h-7 rounded-full bg-[#355746]/10 group-hover:bg-[#355746] text-[#355746] group-hover:text-white flex items-center justify-center transition-colors">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#D9C8AA]/40 bg-white/70 flex items-center justify-between text-xs text-[#746F64]">
              <span>💡 คลิกที่การ์ดเพื่อเปิดอ่านเอกสาร PDF หรือรูปภาพฉบับเต็ม</span>
              <button
                type="button"
                onClick={() => setIsFolderModalOpen(false)}
                className="px-5 py-2 rounded-full bg-[#355746] text-white font-bold hover:bg-[#243D32] transition-colors cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
